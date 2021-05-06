import * as Phaser from "phaser";

import Player, { PLAYER_STATE } from "../logic/player";
import MainCamera from "./mainCamera";
import SelectionBox from "./selectionBox";
import Unit from "./unit";
import MainMap from "./mainMap";
import BuildMarker from "./buildMarker";
import { findUnitFromObject } from "./utils";

export default class PlayerControls {
  scene: Phaser.Scene;
  player: Player;
  debugEnabled: boolean;
  mainCamera: MainCamera;
  selectionBox: SelectionBox;
  buildMarker: BuildMarker;
  cameraControls!: Phaser.Cameras.Controls.FixedKeyControl;
  gameUnits: Unit[];
  mainMap: MainMap;
  constructor(
    scene: Phaser.Scene,
    mainCamera: MainCamera,
    player: Player,
    mainMap: MainMap,
    gameUnits: Unit[]
  ) {
    this.scene = scene;
    this.player = player;
    this.mainCamera = mainCamera;
    this.mainMap = mainMap;
    this.gameUnits = gameUnits;
    this.selectionBox = new SelectionBox(
      this.scene,
      (
        selection: (
          | Phaser.Physics.Arcade.Body
          | Phaser.Physics.Arcade.StaticBody
        )[]
      ) => {
        this.handleSelectionBox(selection);
      }
    );
    this.buildMarker = new BuildMarker(this.scene, this.mainMap.objectLayer);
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
    this.scene.input.keyboard.on("keydown-B", (event: any) => {
      if (this.player.state === PLAYER_STATE.inGameMacro) {
        this.buildMarker.isEnabled = !this.buildMarker.isEnabled;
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
        console.log("Debug vars: ", {
          state: this.player.state,
          buildMarkerEnabled: this.buildMarker.isEnabled,
        });
      }
    });

    this.scene.input.on(
      "pointerdown",
      (
        pointer: Phaser.Input.Pointer,
        currentlyOver: Phaser.GameObjects.GameObject[]
      ) => {
        if (this.player.state === PLAYER_STATE.inGameMacro) {
          if (this.buildMarker.isEnabled) {
            this.buildMarker.createTile();
          } else {
            this.selectionBox.handlePointerDown(pointer, currentlyOver);
          }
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
          if (this.buildMarker.isEnabled && pointer.isDown) {
            //ToDo: implement proper click-and-drag functionality
            //Currently, this creates a new tile every tick
            //this.buildMarker.createTile();
          } else {
            this.selectionBox.handlePointerMove(pointer, currentlyOver);
          }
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
      this.buildMarker.updateMarker();
    }
  }
  setDebugEnabled(enabled: boolean) {
    this.debugEnabled = enabled;
  }
  handleSelectionBox(
    selection: (Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody)[]
  ) {
    //ToDo: this loop should be better optimized
    this.gameUnits.forEach((unit) => (unit.isSelected = false));
    if (selection.length === 0) {
      return;
    }
    selection.forEach(
      (
        object: Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody
      ) => {
        const selectedUnit = findUnitFromObject(
          object.gameObject,
          this.gameUnits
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
  }
}
