import * as Phaser from "phaser";

export default class AlignGrid extends Phaser.GameObjects.Group {
  scene: Phaser.Scene;
  graphics?: Phaser.GameObjects.Graphics;
  cellWidth: number;
  cellHeight: number;
  isVisible: boolean;
  constructor(scene: Phaser.Scene, cols = 3, rows = 3, par = null) {
    super(scene);
    this.scene = scene;
    //cellWidth cell width is the parent width divided by the number of columns
    this.cellWidth = this.scene.renderer.width / cols;
    //cellHeight cell height is the parent height divided the number of rows
    this.cellHeight = this.scene.renderer.height / rows;
    this.isVisible = false;
  }
  //place an object in relation to the grid
  placeAt(xx: number, yy: number, obj: any) {
    //calculate the center of the cell
    //by adding half of the height and width
    //to the x and y of the coordinates
    var x2 = this.cellWidth * xx + this.cellWidth / 2;
    var y2 = this.cellHeight * yy + this.cellHeight / 2;
    obj.x = x2;
    obj.y = y2;
  }
  //mostly for planning and debugging this will
  //create a visual representation of the grid
  show() {
    if (this.graphics) {
      this.isVisible = !this.isVisible;
      this.graphics.setVisible(this.isVisible);
      return;
    }

    this.graphics = this.scene.add.graphics();
    this.graphics.lineStyle(4, 0xff0000, 1);
    this.graphics.setDepth(5);
    this.graphics.beginPath();

    for (var i = 0; i < this.scene.renderer.width; i += this.cellWidth) {
      this.graphics.moveTo(Math.round(i), 0);
      this.graphics.lineTo(Math.round(i), this.scene.renderer.height);
    }
    for (var i = 0; i < this.scene.renderer.height; i += this.cellHeight) {
      this.graphics.moveTo(0, Math.round(i));
      this.graphics.lineTo(this.scene.renderer.width, Math.round(i));
    }

    this.graphics.closePath();
    this.graphics.strokePath();

    this.isVisible = true;
  }
}
