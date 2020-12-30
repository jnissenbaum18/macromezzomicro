import * as Phaser from "phaser";

import PlayerPhysicsGroup from "../engine/playerPhysicsGroup";

export interface IPlayerInput {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  mouseLeft: boolean;
  mouseRight: boolean;
}

export interface IPlayer {
  rotation: number;
  x: number;
  y: number;
  playerId: string;
  team: string;
  originX: number;
  originY: number;
  displaySizeHeight: number;
  displaySizeWidth: number;
  drag: number;
  angularDrag: number;
  maxVelocity: number;
  texture: string;
  input: IPlayerInput;
}

function createPlayer(playerId: string): IPlayer {
  const playerInput: IPlayerInput = {
    left: false,
    right: false,
    up: false,
    down: false,
    mouseLeft: false,
    mouseRight: false,
  };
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
    input: playerInput,
  };
  return player;
}

export default class Players {
  scene: Phaser.Scene;
  physicsGroup: PlayerPhysicsGroup;
  readonly playerMap: Map<string, IPlayer>;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.playerMap = new Map();
    this.physicsGroup = new PlayerPhysicsGroup(scene);
  }
  addPlayer(playerId: string): IPlayer {
    const player = createPlayer(playerId);
    this.physicsGroup.addPlayerPhysics(player);
    this.playerMap.set(player.playerId, player);
    return player;
  }
  removePlayer(playerId: string) {
    this.physicsGroup.removePlayerPhysics(playerId);
    this.playerMap.delete(playerId);
  }
  handlePlayerInput(playerId: string, inputData: IPlayerInput) {
    const player: IPlayer | undefined = this.playerMap.get(playerId);
    if (!player) {
      return;
    }
    player.input = inputData;
    this.playerMap.set(playerId, player);
  }
  updatePlayers() {
    this.physicsGroup.updatePlayerMovement(this.playerMap);
  }
}
