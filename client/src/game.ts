const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { IMapTiles } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";
import MainMap from "./engine/mainMap";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  controls!: Phaser.Cameras.Controls.FixedKeyControl;
  mainCamera!: MainCamera;
  mainMap!: MainMap;
  constructor() {
    super("ClientScene");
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
    this.socket = io();

    this.mainCamera = new MainCamera(this);

    this.socket.on(GAME_EVENTS.newMap, (mapTiles: IMapTiles) => {
      this.mainMap = new MainMap(this, mapTiles);
      this.mainCamera.setSceneBounds(this.mainMap.map);
    });

    const cursors = this.input.keyboard.createCursorKeys();
    this.controls = new Phaser.Cameras.Controls.FixedKeyControl({
      camera: this.mainCamera.camera,
      left: cursors.left,
      right: cursors.right,
      up: cursors.up,
      down: cursors.down,
      speed: 0.5,
    });
  }
  update(time: any, delta: any) {
    this.controls.update(delta);
    if (this.mainMap) {
      this.mainMap.updateMarker();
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
