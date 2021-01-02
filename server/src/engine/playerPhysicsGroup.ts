import * as Phaser from "phaser";
import Players, { IPlayer } from "../logic/players";

export interface PlayerBody extends Phaser.GameObjects.GameObject {
  playerId?: string;
}

export default class PlayerPhysicsGroup {
  physicsGroup: Phaser.Physics.Arcade.Group;
  scene: Phaser.Scene;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.physicsGroup = this.scene.physics.add.group();
  }

  updatePlayerMovement(playerMap: Map<string, IPlayer>) {
    this.physicsGroup.getChildren().forEach((playerBody: PlayerBody) => {
      if (!playerBody.playerId) {
        return;
      }
      const player = playerMap.get(playerBody.playerId);
      if (!player) {
        return;
      }

      /* physics.getChildren returns a gameObject which can be an 
      arcade or matter physics body depending on the game config. 
      In this case, we know arcade physics is being used, so we need
      to explicitly tell typescript we're using the arcade physics body */
      const body = playerBody.body as Phaser.Physics.Arcade.Body;
      if (player.input.up) {
        body.setVelocityY(-10);
      }
      if (player.input.down) {
        body.setVelocityY(10);
      }
      if (player.input.left) {
        body.setVelocityX(-10);
      }
      if (player.input.right) {
        body.setVelocityX(10);
      }

      player.x = body.x;
      player.y = body.y;

      playerMap.set(playerBody.playerId, player);
    });
    this.physicsGroup.world.setBounds(0, 0, 100, 100);
  }
  addPlayerPhysics(player: IPlayer) {
    //https://github.com/photonstorm/phaser/issues/5468
    /* const playerBody: PlayerBody = this.scene.physics.add
      .image(player.x, player.y, player.texture)
      .setOrigin(player.originX, player.originY)
      .setDisplaySize(player.displaySizeWidth, player.displaySizeHeight)
      .setDrag(player.drag)
      .setAngularDrag(player.angularDrag)
      .setMaxVelocity(player.maxVelocity);
    playerBody.playerId = player.playerId;
    this.physicsGroup.add(playerBody); */
  }
  removePlayerPhysics(playerId: string) {
    this.physicsGroup.getChildren().forEach((playerBody: PlayerBody) => {
      if (playerId === playerBody.playerId) {
        playerBody.destroy();
      }
    });
  }
}
