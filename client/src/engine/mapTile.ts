import * as Phaser from "phaser";

export interface IMapTileConfig {
  mapObjectLayer: Phaser.Tilemaps.TilemapLayer;
  tileType: number;
  worldPointX: number;
  worldPointY: number;
}

export default class MapTile {
  scene: Phaser.Scene;
  mapObjectLayer: Phaser.Tilemaps.TilemapLayer;
  tileObject: Phaser.Tilemaps.Tile;
  _worldPointX: number;
  _worldPointY: number;
  constructor(scene: Phaser.Scene, config: IMapTileConfig) {
    const { mapObjectLayer, tileType, worldPointX, worldPointY } = config;
    this.scene = scene;
    this.mapObjectLayer = mapObjectLayer;
    this._worldPointX = worldPointX;
    this._worldPointY = worldPointY;

    this.tileObject = this.mapObjectLayer.putTileAtWorldXY(
      tileType,
      this._worldPointX,
      this._worldPointY
    );
  }
}
