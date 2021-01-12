const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { ITiledMap } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";
import MainMap from "./engine/mainMap";
import PlayerControls from "./engine/playerControls";
import Unit from "./engine/unit";
import Player, { PLAYER_STATE } from "./logic/player";
import MapPhysics from "../../server/src/engine/mapPhysics";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  mainCamera!: MainCamera;
  mainMap!: MainMap;
  player!: Player;
  playerControls!: PlayerControls;
  unit!: Unit;
  debugEnabled: boolean;
  constructor() {
    super("ClientScene");
    this.debugEnabled = false;
  }

  preload() {
    console.log("client preloading...");
    this.load.image(
      "kenny_platformer_64x64",
      "assets/tilemaps/tiles/kenny_platformer_64x64.png"
    );
    this.load.image("red_circle", "assets/columns-red.png");
    this.load.tilemapTiledJSON(
      "multiple-layers-map",
      "assets/tilemaps/maps/multiple-layers.json"
    );
    this.load.spritesheet(
      "unit",
      "../assets/spritesheets/0x72-industrial-player-32px-extruded.png",
      {
        frameWidth: 32,
        frameHeight: 32,
        margin: 1,
        spacing: 2,
      }
    );
  }
  create() {
    console.log("client scene created");

    //Init game logic
    this.unit = new Unit(this);
    this.player = new Player(this.unit);

    //Init engine
    this.socket = io();
    this.mainCamera = new MainCamera(this);

    this.playerControls = new PlayerControls(
      this,
      this.mainCamera,
      this.player
    );

    this.playerControls.create();

    this.player.setPlayerState(PLAYER_STATE.inGameMicro);

    //Establish IO connection and generate game
    this.socket.on(GAME_EVENTS.newMap, (mapTiles: ITiledMap) => {
      this.mainMap = new MainMap(this, mapTiles);
      this.mainCamera.setSceneBounds(this.mainMap.map);
    });

    this.input.keyboard.on("keydown-BACKTICK", (event: any) => {
      this.debugEnabled = !this.debugEnabled;
      console.log("toggle debug mode, set to: ", this.debugEnabled);
    });
  }
  update(time: any, delta: any) {
    this.playerControls.setDebugEnabled(this.debugEnabled);
    this.playerControls.update(time, delta);
    this.unit.update();
    // if (this.player.state === PLAYER_STATE.inGameMicro) {
    //   this.microControls.setMicroEnabled(true);
    //   this.microControls.update(time, delta);
    // }
    // if (this.player.state === PLAYER_STATE.inGameMacro) {
    //   this.macroControls.setMacroEnabled(true);
    //   this.macroControls.update(time, delta);
    //   if (this.mainMap) {
    //     this.mainMap.updateMarker();
    //   }
    // }
  }
}

const config = {
  type: Phaser.AUTO,
  parent: "phaser-example",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: true,
    },
  },
  zoom: 1,
  width: 800,
  height: 800,
  scene: ClientScene,
};

const game = new Phaser.Game(config);
