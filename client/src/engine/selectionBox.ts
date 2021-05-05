import * as Phaser from "phaser";
//https://blog.ourcade.co/posts/2020/phaser3-detect-overlap-sprites-selection-box/

type SelectionHandler = (
  selected: Phaser.Physics.Arcade.Body[] | Phaser.Physics.Arcade.StaticBody[]
) => void;

export default class SelectionBox {
  selection!: Phaser.GameObjects.Rectangle;
  scene: Phaser.Scene;
  selectionHandler: SelectionHandler;
  constructor(scene: Phaser.Scene, selectionHandler: SelectionHandler) {
    this.selection = scene.add.rectangle(0, 0, 0, 0, 0x1d7196, 0.5);
    this.scene = scene;
    this.selectionHandler = selectionHandler;
  }
  create() {
    this.scene.input.on(
      Phaser.Input.Events.POINTER_DOWN,
      this.handlePointerDown,
      this
    );
    this.scene.input.on(
      Phaser.Input.Events.POINTER_MOVE,
      this.handlePointerMove,
      this
    );
    this.scene.input.on(
      Phaser.Input.Events.POINTER_UP,
      this.handlePointerUp,
      this
    );
  }
  handlePointerDown(
    pointer: Phaser.Input.Pointer,
    currentlyOver: Phaser.GameObjects.GameObject[]
  ) {
    //clear previous selection
    this.selectionHandler([]);

    this.selection.x = pointer.x;
    this.selection.y = pointer.y;
  }

  handlePointerMove(
    pointer: Phaser.Input.Pointer,
    currentlyOver: Phaser.GameObjects.GameObject[]
  ) {
    if (!pointer.isDown) {
      return;
    }

    const dx = pointer.x - pointer.prevPosition.x;
    const dy = pointer.y - pointer.prevPosition.y;

    this.selection.width += dx;
    this.selection.height += dy;

    // create a new Rectangle
    const selectionRect = new Phaser.Geom.Rectangle(
      this.selection.x,
      this.selection.y,
      this.selection.width,
      this.selection.height
    );

    // check if width or height is negative
    // and then adjust
    if (selectionRect.width < 0) {
      selectionRect.x += selectionRect.width;
      selectionRect.width *= -1;
    }
    if (selectionRect.height < 0) {
      selectionRect.y += selectionRect.height;
      selectionRect.height *= -1;
    }

    // use the new Rectangle to check for overlap
    const selected = this.scene.physics.overlapRect(
      selectionRect.x,
      selectionRect.y,
      selectionRect.width,
      selectionRect.height
    );

    // do something with selected
    this.selectionHandler(selected);
  }

  handlePointerUp(
    pointer: Phaser.Input.Pointer,
    currentlyOver: Phaser.GameObjects.GameObject[]
  ) {
    this.selection.width = 0;
    this.selection.height = 0;
  }
}
