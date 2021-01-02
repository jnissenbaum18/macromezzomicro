const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { IMapTiles } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  controls!: Phaser.Cameras.Controls.FixedKeyControl;
  mainCamera!: MainCamera;
  marker!: Phaser.GameObjects.Graphics;
  map!: Phaser.Tilemaps.Tilemap;
  mapGroundLayer!: Phaser.Tilemaps.TilemapLayer;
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
      this.map = this.make.tilemap({
        // data: mapTiles,
        key: "multiple-layers-map",
        tileWidth: 64,
        tileHeight: 64,
      });
      const tiles = this.map.addTilesetImage("kenny_platformer_64x64");

      const rockLayer = this.map.createLayer("Rock Layer", tiles, 0, 0);
      const waterLayer = this.map.createLayer("Water Layer", tiles, 0, 0);
      const platformLayer = this.map.createLayer("Platform Layer", tiles, 0, 0);
      const stuffLayer = this.map.createLayer("Stuff Layer", tiles, 0, 0);
      this.mapGroundLayer = platformLayer;

      rockLayer.alpha = 0.5;
      waterLayer.alpha = 0.5;
      platformLayer.alpha = 0.5;
      stuffLayer.alpha = 0.5;

      selectLayer(this.map, platformLayer);

      this.mainCamera.setSceneBounds(this.map);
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
    this.marker = this.add.graphics();
    this.marker.lineStyle(5, 0xffffff, 1);
    this.marker.strokeRect(0, 0, 64, 64);
    this.marker.lineStyle(3, 0xff4f78, 1);
    this.marker.strokeRect(0, 0, 64, 64);
  }
  update(time: any, delta: any) {
    this.controls.update(delta);

    const mouseWorldPoint = new Phaser.Math.Vector2();
    const mousePointer = this.input.activePointer.positionToCamera(
      this.cameras.main,
      mouseWorldPoint
    );

    // Place the marker in world space, but snap it to the tile grid. If we convert world -> tile and
    // then tile -> world, we end up with the position of the tile under the pointer
    if (this.mapGroundLayer) {
      const pointerTileXY = this.mapGroundLayer.worldToTileXY(
        mouseWorldPoint.x,
        mouseWorldPoint.y
      );
      const snappedWorldPoint = this.mapGroundLayer.tileToWorldXY(
        pointerTileXY.x,
        pointerTileXY.y
      );
      this.marker.setPosition(snappedWorldPoint.x, snappedWorldPoint.y);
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

function selectLayer(map: any, layer: any) {
  // You can use map.setLayer(...) or map.layer. Either can be set using a layer name, layer
  // index, StaticTilemapLayer/DynamicTilemapLayer.
  map.setLayer(layer);

  layer.alpha = 1;
}
