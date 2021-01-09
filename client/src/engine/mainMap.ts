import * as Phaser from "phaser";
import { ITiledMap } from "../../../server/src/logic/worldMap";

export default class MainMap {
  scene: Phaser.Scene;
  public map: Phaser.Tilemaps.Tilemap;
  marker: Phaser.GameObjects.Graphics;
  objectLayer: Phaser.Tilemaps.TilemapLayer;
  constructor(scene: Phaser.Scene, mapTiles: ITiledMap) {
    this.scene = scene;
    this.map = scene.make.tilemap({
      //   data: mapTiles,
      key: "multiple-layers-map",
      tileWidth: 64,
      tileHeight: 64,
    });
    const tiles = this.map.addTilesetImage("kenny_platformer_64x64");

    const rockLayer = this.map.createLayer("Rock Layer", tiles, 0, 0);
    const waterLayer = this.map.createLayer("Water Layer", tiles, 0, 0);
    const platformLayer = this.map.createLayer("Platform Layer", tiles, 0, 0);
    const stuffLayer = this.map.createLayer("Stuff Layer", tiles, 0, 0);

    rockLayer.alpha = 0.5;
    waterLayer.alpha = 0.5;
    platformLayer.alpha = 0.5;
    stuffLayer.alpha = 0.5;

    // When you create a layer, that becomes the currently 'selected' layer within the map. That
    // means any tile operation on the map right now will be operating on 'Stuff Layer'.
    this.selectLayer(platformLayer);
    this.objectLayer = platformLayer;

    this.marker = this.scene.add.graphics();
    this.marker.lineStyle(5, 0xffffff, 1);
    this.marker.strokeRect(0, 0, 64, 64);
    this.marker.lineStyle(3, 0xff4f78, 1);
    this.marker.strokeRect(0, 0, 64, 64);
  }
  selectLayer(layer: Phaser.Tilemaps.TilemapLayer) {
    this.map.setLayer(layer);
    layer.alpha = 1;
  }
  updateMarker() {
    const mouseWorldPoint = new Phaser.Math.Vector2();
    const mousePointer = this.scene.input.activePointer.positionToCamera(
      this.scene.cameras.main,
      mouseWorldPoint
    );

    // Place the marker in world space, but snap it to the tile grid. If we convert world -> tile and
    // then tile -> world, we end up with the position of the tile under the pointer
    const pointerTileXY = this.objectLayer.worldToTileXY(
      mouseWorldPoint.x,
      mouseWorldPoint.y
    );
    const snappedWorldPoint = this.objectLayer.tileToWorldXY(
      pointerTileXY.x,
      pointerTileXY.y
    );
    this.marker.setPosition(snappedWorldPoint.x, snappedWorldPoint.y);
  }
}
