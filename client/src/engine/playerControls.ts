import * as Phaser from "phaser";

import Player, { PLAYER_STATE } from "../logic/player";
import MainCamera from "./mainCamera";
import SelectionBox from "./selectionBox";
import Unit from "./unit";

export default class PlayerControls {
  scene: Phaser.Scene;
  player: Player;
  debugEnabled: boolean;
  mainCamera: MainCamera;
  selectionBox: SelectionBox;
  cameraControls!: Phaser.Cameras.Controls.FixedKeyControl;
  gameUnits: Unit[];
  constructor(
    scene: Phaser.Scene,
    mainCamera: MainCamera,
    player: Player,
    gameUnits: Unit[]
  ) {
    this.scene = scene;
    this.player = player;
    this.mainCamera = mainCamera;
    this.gameUnits = gameUnits;
    this.selectionBox = new SelectionBox(this.scene, (selection) => {
      //ToDo: this loop should be better optimized
      this.gameUnits.forEach((unit) => (unit.isSelected = false));
      selection.forEach(
        (
          object: Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody
        ) => {
          const selectedUnit = this.gameUnits.find(
            (unit) => unit.name === object.gameObject.name
          );
          if (selectedUnit) {
            selectedUnit.isSelected = true;
          } else {
            console.error(
              "Could not find selected unit: ",
              object.gameObject.name
            );
          }
        }
      );

      console.log("selected ", selection);
    });
    this.debugEnabled = false;
  }
  create() {
    this.scene.input.keyboard.on("keydown-W", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(null, -this.player.unit.defaultVelocity);
      }
    });
    this.scene.input.keyboard.on("keyup-W", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(null, 0);
      }
    });
    this.scene.input.keyboard.on("keydown-A", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(-this.player.unit.defaultVelocity);
      }
    });
    this.scene.input.keyboard.on("keyup-A", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(0);
      }
    });
    this.scene.input.keyboard.on("keydown-S", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(null, this.player.unit.defaultVelocity);
      }
    });
    this.scene.input.keyboard.on("keyup-S", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(null, 0);
      }
    });
    this.scene.input.keyboard.on("keydown-D", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(this.player.unit.defaultVelocity);
      }
    });
    this.scene.input.keyboard.on("keyup-D", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMicro) {
        this.player.unit.setVelocity(0);
      }
    });
    this.scene.input.keyboard.on("keydown-ONE", (event: any) => {
      if (this.debugEnabled) {
        this.player.setPlayerState(PLAYER_STATE.inGameMacro);
      }
    });
    this.scene.input.keyboard.on("keydown-TWO", (event: any) => {
      if (this.debugEnabled) {
        this.player.setPlayerState(PLAYER_STATE.inGameMezzo);
      }
    });
    this.scene.input.keyboard.on("keydown-THREE", (event: any) => {
      if (this.debugEnabled) {
        this.player.setPlayerState(PLAYER_STATE.inGameMicro);
      }
    });
    this.scene.input.keyboard.on("keydown-Q", (event: any) => {
      if (this.debugEnabled) {
        console.log(this.player.state);
      }
    });

    this.scene.input.on(
      "pointerdown",
      (
        pointer: Phaser.Input.Pointer,
        currentlyOver: Phaser.GameObjects.GameObject[]
      ) => {
        if (this.player.state === PLAYER_STATE.inGameMacro) {
          this.selectionBox.handlePointerDown(pointer, currentlyOver);
        }
      }
    );
    this.scene.input.on(
      "pointermove",
      (
        pointer: Phaser.Input.Pointer,
        currentlyOver: Phaser.GameObjects.GameObject[]
      ) => {
        if (this.player.state === PLAYER_STATE.inGameMacro) {
          this.selectionBox.handlePointerMove(pointer, currentlyOver);
        }
      }
    );
    this.scene.input.on(
      "pointerup",
      (
        pointer: Phaser.Input.Pointer,
        currentlyOver: Phaser.GameObjects.GameObject[]
      ) => {
        if (this.player.state === PLAYER_STATE.inGameMacro) {
          this.selectionBox.handlePointerUp(pointer, currentlyOver);
        }
      }
    );

    const cursors = this.scene.input.keyboard.createCursorKeys();
    this.cameraControls = new Phaser.Cameras.Controls.FixedKeyControl({
      camera: this.mainCamera.camera,
      left: cursors.left,
      right: cursors.right,
      up: cursors.up,
      down: cursors.down,
      speed: 0.5,
    });
  }
  update(time: any, delta: any) {
    if (this.player.state === PLAYER_STATE.inGameMicro) {
      this.cameraControls.update(delta);
      // this.player.playerPhysics.sprite.body.velocity.normalize().scale(100);
    }
    if (this.player.state === PLAYER_STATE.inGameMacro) {
      // this.cameraControls.update(delta);
    }
  }
  setDebugEnabled(enabled: boolean) {
    this.debugEnabled = enabled;
  }
}
