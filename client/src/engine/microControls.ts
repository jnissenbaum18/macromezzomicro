import * as Phaser from "phaser";
import MainCamera from "./mainCamera";

export default class MicroControls {
  scene: Phaser.Scene;
  controls: Phaser.Cameras.Controls.FixedKeyControl;
  constructor(scene: Phaser.Scene, mainCamera: MainCamera) {
    this.scene = scene;
    const cursors = this.scene.input.keyboard.createCursorKeys();
    this.controls = new Phaser.Cameras.Controls.FixedKeyControl({
      camera: mainCamera.camera,
      left: cursors.left,
      right: cursors.right,
      up: cursors.up,
      down: cursors.down,
      speed: 0.5,
    });
  }
  update(time: any, delta: any) {
    this.controls.update(delta);
  }
}
