import * as Phaser from "phaser";
import { ITiledMap } from "../../../server/src/logic/worldMap";

export default class MainMap {
  scene: Phaser.Scene;
  public map: Phaser.Tilemaps.Tilemap;
  objectLayer: Phaser.Tilemaps.TilemapLayer;
  groundLayer: Phaser.Tilemaps.TilemapLayer;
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

    //Define which tile indexes have collision
    rockLayer.setCollisionBetween(0, 100);
    platformLayer.setCollisionBetween(0, 100);

    // When you create a layer, that becomes the currently 'selected' layer within the map. That
    // means any tile operation on the map right now will be operating on 'Stuff Layer'.
    this.selectLayer(platformLayer);
    this.objectLayer = platformLayer;
    this.groundLayer = rockLayer;
  }
  selectLayer(layer: Phaser.Tilemaps.TilemapLayer) {
    this.map.setLayer(layer);
    layer.alpha = 1;
  }
}
