import * as Phaser from "phaser";

import IO from "./engine/io";
import Players, { IPlayer } from "./logic/players";

/* A little bit of JSDOM magic. JSDOM is running this file
in its own simulated window instance. Therefore, this file
has access to the mocked global window object*/
const jsdomWindow: any = window;

export default class ServerScene extends Phaser.Scene {
  io: IO;
  players!: Players;
  constructor() {
    super("ServerScene");
    this.io = new IO(jsdomWindow.io);
  }

  preload() {
    console.log("server preloading...");
    this.load.image("ship", "assets/spaceShips_001.png");
    this.load.image("star", "assets/star_gold.png");
  }
  create() {
    console.log("server scene created");
    this.players = new Players(this);
    this.io.createEvents(this.players);
  }
  update() {
    this.players.updatePlayers();
    this.io.onUpdatePlayers(this.players);
  }
}

const config = {
  type: Phaser.HEADLESS,
  parent: "phaser-example",
  width: 800,
  height: 600,
  physics: {
    default: "arcade",
    arcade: {
      debug: false,
      gravity: { y: 0 },
    },
  },
  scene: ServerScene,
  autoFocus: false,
};

const game = new Phaser.Game(config);

jsdomWindow.gameLoaded();
