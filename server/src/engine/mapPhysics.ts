import * as Phaser from "phaser";

import { ITiledMap } from "../logic/worldMap";

export default class MapPhysics {
  scene: Phaser.Scene;
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }
  generateMap(level: ITiledMap) {
    const map = this.scene.make.tilemap({
      // data: level,
      tileWidth: 16,
      tileHeight: 16,
    });
    const tiles = map.addTilesetImage("tiles");
    const layer = map.createLayer(0, tiles, 0, 0);
  }
}
