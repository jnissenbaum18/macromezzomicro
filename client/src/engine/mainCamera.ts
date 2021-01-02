import * as Phaser from "phaser";

export default class MainCamera {
  scene: Phaser.Scene;
  public camera: Phaser.Cameras.Scene2D.Camera;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.camera = this.scene.cameras.main;
  }
  setSceneBounds(map: Phaser.Tilemaps.Tilemap) {
    this.camera.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  }
}
