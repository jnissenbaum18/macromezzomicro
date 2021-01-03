import * as Phaser from "phaser";

import Player, { PLAYER_STATE } from "../logic/player";

export default class DebugControls {
  scene: Phaser.Scene;
  debugEnabled: boolean;
  constructor(scene: Phaser.Scene, player: Player) {
    this.scene = scene;
    this.debugEnabled = false;
    this.scene.input.keyboard.on("keydown-A", (event: any) => {
      if (this.debugEnabled) {
        player.setPlayerState(PLAYER_STATE.inGameMacro);
      }
    });
    this.scene.input.keyboard.on("keydown-E", (event: any) => {
      if (this.debugEnabled) {
        player.setPlayerState(PLAYER_STATE.inGameMezzo);
      }
    });
    this.scene.input.keyboard.on("keydown-I", (event: any) => {
      if (this.debugEnabled) {
        player.setPlayerState(PLAYER_STATE.inGameMicro);
      }
    });
    this.scene.input.keyboard.on("keydown-Q", (event: any) => {
      if (this.debugEnabled) {
        console.log(player.state);
      }
    });
  }
  setDebugEnabled(debugEnabled: boolean) {
    this.debugEnabled = debugEnabled;
  }
  update() {}
}
