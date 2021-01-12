import * as Phaser from "phaser";

export default class Unit {
  scene: Phaser.Scene;
  sprite: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  // overlay: Phaser.GameObjects.Container;
  isSelected: boolean;
  isSelectedOverlay: Phaser.GameObjects.Sprite;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.sprite = scene.physics.add
      .sprite(20, 20, "unit", 0)
      //   .setDrag(1000, 0)
      .setMaxVelocity(400, 400);
    // this.sprite.
    this.sprite.setName("unit");
    this.isSelectedOverlay = scene.add
      .sprite(this.sprite.x + 15, this.sprite.y - 5, "red_circle")
      .setScale(0.25);
    this.isSelected = false;
    // this.overlay = this.scene.add.container(this.sprite.x, this.sprite.y);

    // this.overlay.add([this.isSelectedOverlay]);
  }
  setIsSelected(isSelected: boolean) {
    this.isSelected = isSelected;
  }
  update() {
    this.isSelectedOverlay.setVisible(this.isSelected);
    this.isSelectedOverlay.setPosition(this.sprite.x + 15, this.sprite.y - 5);
  }
}
