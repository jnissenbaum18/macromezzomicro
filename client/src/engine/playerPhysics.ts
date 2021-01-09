import * as Phaser from "phaser";

export default class PlayerPhysics {
  scene: Phaser.Scene;
  sprite: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.sprite = scene.physics.add
      .sprite(20, 20, "player", 0)
      //   .setDrag(1000, 0)
      .setMaxVelocity(400, 400);
  }
}
