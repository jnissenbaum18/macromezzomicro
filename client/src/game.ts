const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { IMapTiles } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";
import MainMap from "./engine/mainMap";
import MicroControls from "./engine/microControls";
import DebugControls from "./engine/debugControls";
import Player, { PLAYER_STATE } from "./logic/player";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  mainCamera!: MainCamera;
  mainMap!: MainMap;
  player!: Player;
  microControls!: MicroControls;
  debugControls!: DebugControls;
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
    this.load.tilemapTiledJSON(
      "multiple-layers-map",
      "assets/tilemaps/maps/multiple-layers.json"
    );
  }
  create() {
    console.log("client scene created");

    //Init engine
    this.socket = io();
    this.mainCamera = new MainCamera(this);
    this.microControls = new MicroControls(this, this.mainCamera);

    //Init game logic
    this.player = new Player();

    this.debugControls = new DebugControls(this, this.player);

    this.player.setPlayerState(PLAYER_STATE.inGameMicro);

    //Establish IO connection and generate game
    this.socket.on(GAME_EVENTS.newMap, (mapTiles: IMapTiles) => {
      this.mainMap = new MainMap(this, mapTiles);
      this.mainCamera.setSceneBounds(this.mainMap.map);
    });

    this.input.keyboard.on("keydown-BACKTICK", (event: any) => {
      this.debugEnabled = !this.debugEnabled;
      console.log("toggle debug mode, set to: ", this.debugEnabled);
    });
  }
  update(time: any, delta: any) {
    this.debugControls.setDebugEnabled(this.debugEnabled);
    if (this.player.state === PLAYER_STATE.inGameMicro) {
      this.microControls.update(time, delta);
    }
    if (this.player.state === PLAYER_STATE.inGameMacro) {
      // this.microControls.update(time, delta);
      if (this.mainMap) {
        this.mainMap.updateMarker();
      }
    }
  }
}

const config = {
  type: Phaser.AUTO,
  parent: "phaser-example",
  zoom: 1,
  width: 800,
  height: 800,
  scene: ClientScene,
};

const game = new Phaser.Game(config);
