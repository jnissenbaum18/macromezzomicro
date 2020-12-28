import * as Phaser from "phaser";

export interface IPlayer {
  rotation: number;
  x: number;
  y: number;
  playerId: number;
  team: string;
  originX: number;
  originY: number;
  displaySizeHeight: number;
  displaySizeWidth: number;
  drag: number;
  angularDrag: number;
  maxVelocity: number;
  texture: string;
  // input: Input
}

function createPlayer(playerId: number): IPlayer {
  const player: IPlayer = {
    rotation: 0,
    x: Math.floor(Math.random() * 700) + 50,
    y: Math.floor(Math.random() * 500) + 50,
    playerId,
    team: Math.floor(Math.random() * 2) == 0 ? "red" : "blue",
    originX: 0.5,
    originY: 0.5,
    displaySizeHeight: 40,
    displaySizeWidth: 53,
    drag: 100,
    angularDrag: 100,
    maxVelocity: 200,
    texture: "ship",
  };
  return player;
}

export class Players {
  physicsGroup: Phaser.Physics.Arcade.Group;
  scene: Phaser.Scene;
  readonly playerMap: Map<number, IPlayer>;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.physicsGroup = this.scene.physics.add.group();
    this.playerMap = new Map();
  }
  addPlayer(playerId: number): IPlayer {
    const player = createPlayer(playerId);
    console.log("new player ", player);
    //https://github.com/photonstorm/phaser/issues/5468
    // const playerPhysics = this.scene.physics.add
    //   .image(player.x, player.y, player.texture)
    //   .setOrigin(player.originX, player.originY)
    //   .setDisplaySize(player.displaySizeWidth, player.displaySizeHeight)
    //   .setDrag(player.drag)
    //   .setAngularDrag(player.angularDrag)
    //   .setMaxVelocity(player.maxVelocity);

    this.playerMap.set(player.playerId, player);
    // this.physicsGroup.add(playerPhysics);
    return player;
  }
  removePlayer(playerId: number) {
    this.physicsGroup.getChildren().forEach((player) => {
      /* if (playerId === player.playerId) {
            player.destroy();
        } */
    });
    this.playerMap.delete(playerId);
  }
}
