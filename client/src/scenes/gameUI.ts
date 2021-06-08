import * as Phaser from "phaser";

import MiniMap from "../engine/miniMap";

export default class GameUI extends Phaser.Scene {
  miniMap!: MiniMap;
  gameScene!: Phaser.Scene;
  constructor() {
    super({ key: "GameUI" });
  }
  create() {
    this.gameScene = this.scene.manager.getScene("ClientScene");
    this.miniMap = new MiniMap(this.gameScene);
  }
}
