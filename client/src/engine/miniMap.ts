import * as Phaser from "phaser";

export default class MiniMap {
  scene: Phaser.Scene;
  miniMap: Phaser.Cameras.Scene2D.Camera;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.miniMap = scene.cameras
      .add(0, 380, 1024 / 3, 768 / 2.5)
      .setZoom(0.15)
      .setScroll(1000, 800)
      .setAlpha(1)
      .setBackgroundColor("#000000");
    // Phaser.Display.Align.In.BottomLeft(this.miniMap, this.scene);
  }
}
