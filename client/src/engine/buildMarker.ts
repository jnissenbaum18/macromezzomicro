import * as Phaser from "phaser";
import MapTile from "./mapTile";

export default class BuildMarker {
  scene: Phaser.Scene;
  marker: Phaser.GameObjects.Graphics;
  mapObjectLayer: Phaser.Tilemaps.TilemapLayer;
  private _isEnabled: boolean;
  private _snappedPointX: number;
  private _snappedPointY: number;
  constructor(
    scene: Phaser.Scene,
    mapObjectLayer: Phaser.Tilemaps.TilemapLayer
  ) {
    this.scene = scene;
    this.mapObjectLayer = mapObjectLayer;

    this.marker = this.scene.add.graphics();
    this.marker.lineStyle(5, 0xffffff, 1);
    this.marker.strokeRect(0, 0, 64, 64);
    this.marker.lineStyle(3, 0xff4f78, 1);
    this.marker.strokeRect(0, 0, 64, 64);
    this._isEnabled = false;
    this._snappedPointX = 0;
    this._snappedPointY = 0;
  }
  get isEnabled() {
    return this._isEnabled;
  }
  set isEnabled(isEnabled) {
    this._isEnabled = isEnabled;
  }
  updateMarker() {
    const mouseWorldPoint = new Phaser.Math.Vector2();
    const mousePointer = this.scene.input.activePointer.positionToCamera(
      this.scene.cameras.main,
      mouseWorldPoint
    );

    // Place the marker in world space, but snap it to the tile grid. If we convert world -> tile and
    // then tile -> world, we end up with the position of the tile under the pointer
    const pointerTileXY = this.mapObjectLayer.worldToTileXY(
      mouseWorldPoint.x,
      mouseWorldPoint.y
    );
    const snappedWorldPoint = this.mapObjectLayer.tileToWorldXY(
      pointerTileXY.x,
      pointerTileXY.y
    );
    this._snappedPointX = snappedWorldPoint.x;
    this._snappedPointY = snappedWorldPoint.y;
    this.marker.setVisible(this._isEnabled);
    this.marker.setPosition(snappedWorldPoint.x, snappedWorldPoint.y);
  }
  createTile(): MapTile {
    const tile = new MapTile(this.scene, {
      mapObjectLayer: this.mapObjectLayer,
      tileType: 6,
      worldPointX: this._snappedPointX,
      worldPointY: this._snappedPointY,
    });
    return tile;
  }
}
