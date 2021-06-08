const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { ITiledMap } from "../../server/src/logic/worldMap";

import GameUI from "./scenes/gameUI";

import MainCamera from "./engine/mainCamera";
import MainMap from "./engine/mainMap";
import PlayerControls from "./engine/playerControls";
import Unit, { IUnitConfig } from "./engine/unit";
import Player, { PLAYER_STATE } from "./logic/player";
import Minion from "./logic/minion";
import MapTile from "./engine/mapTile";
import MapPhysics from "../../server/src/engine/mapPhysics";
import { findUnitFromObject } from "./engine/utils";
import AlignGrid from "./engine/alignGrid";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  mainCamera!: MainCamera;
  mainMap!: MainMap;
  player!: Player;
  minions!: Minion[];
  mapTiles!: MapTile[];
  playerControls!: PlayerControls;
  units!: Unit[];
  debugEnabled: boolean;
  constructor() {
    super("ClientScene");
    this.debugEnabled = false;
  }

  preload() {
    console.log("client preloading...");
    this.load.image(
      "kenny_platformer_64x64",
      "assets/tilemaps/tiles/kenny_platformer_64x64.png"
    );
    this.load.image("red_circle", "assets/columns-red.png");
    this.load.tilemapTiledJSON(
      "multiple-layers-map",
      "assets/tilemaps/maps/multiple-layers.json"
    );
    this.load.spritesheet(
      "unit",
      "../assets/spritesheets/0x72-industrial-player-32px-extruded.png",
      {
        frameWidth: 32,
        frameHeight: 32,
        margin: 1,
        spacing: 2,
      }
    );
  }
  create() {
    console.log("client scene created");

    //Init game logic
    const playerUnit = new Unit(this, {
      name: "player",
      textureKey: "unit",
      spawnX: 100,
      spawnY: 100,
    });
    this.player = new Player(playerUnit);
    this.minions = spawnMinions(this);
    this.units = [
      this.player.unit,
      ...this.minions.map((minion) => minion.unit),
    ];

    //Init engine
    this.socket = io();
    this.mainCamera = new MainCamera(this);

    this.player.setPlayerState(PLAYER_STATE.inGameMicro);

    //Establish IO connection and generate game
    this.socket.on(GAME_EVENTS.newMap, (tiledMap: ITiledMap) => {
      this.mainMap = new MainMap(this, tiledMap);
      this.mapTiles = [];
      this.mainCamera.setSceneBounds(this.mainMap.map);

      this.playerControls = new PlayerControls(
        this,
        this.mainCamera,
        this.player,
        this.mainMap,
        this.units
      );

      this.playerControls.create();
      this.createColliders();

      this.scene.run("GameUI");
    });

    this.input.keyboard.on("keydown-BACKTICK", (event: any) => {
      this.debugEnabled = !this.debugEnabled;
      console.log(`toggle debug mode, set to: ${this.debugEnabled}
      Common debug hotkeys:
      Q: log debug vars
      1: set player to macro state
      2: set player to mezzo state
      3: set player to micro state
      B: enable build marker`);
    });
  }
  createColliders() {
    /* I'm not happy with how much looping is going on here.
    Need to refactor with a JS Map or Set */

    //Players collide with minions
    this.physics.add.collider(
      this.player.unit.container,
      this.minions.map((minion) => minion.unit.container),
      (playerContainer, minionContainer) => {
        console.log("minion collision");
        this.player.onCollision(this.units);
        const collidedMinion = this.minions.find(
          (minion) =>
            minion.unit.name ===
            findUnitFromObject(minionContainer, this.units)?.name
        );
        collidedMinion?.onCollision(this.units);
      }
    );

    //Players collide with tiles
    this.physics.add.collider(
      this.player.unit.container,
      this.mainMap.groundLayer,
      (playerContainer, tileObject) => {
        console.log("player collided with tile");
      }
    );

    //Players collide with objects
    this.physics.add.collider(
      this.player.unit.container,
      this.mainMap.objectLayer,
      (playerContainer, tileObject) => {
        console.log("player collided with object");
      }
    );
  }
  update(time: any, delta: any) {
    if (this.playerControls) {
      this.playerControls.setDebugEnabled(this.debugEnabled);
      this.playerControls.update(time, delta);
    }
    this.units.forEach((unit) => {
      unit.update();
    });
    // if (this.player.state === PLAYER_STATE.inGameMicro) {
    //   this.microControls.setMicroEnabled(true);
    //   this.microControls.update(time, delta);
    // }
    // if (this.player.state === PLAYER_STATE.inGameMacro) {
    //   this.macroControls.setMacroEnabled(true);
    //   this.macroControls.update(time, delta);
    //   if (this.mainMap) {
    //     this.mainMap.updateMarker();
    //   }
    // }
  }
}

function spawnMinions(scene: Phaser.Scene): Minion[] {
  const minions: Minion[] = [];
  for (let index = 2; index < 7; index++) {
    const minionConfig: IUnitConfig = {
      name: `Minion-${index}`,
      textureKey: "unit",
      spawnX: index * 100,
      spawnY: index * 100,
    };
    const minionUnit = new Unit(scene, minionConfig);
    const minion = new Minion(minionUnit);
    minions.push(minion);
  }
  return minions;
}

const config = {
  type: Phaser.AUTO,
  parent: "phaser-example",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: true,
    },
  },
  zoom: 1,
  scene: [ClientScene, GameUI],
};

const game = new Phaser.Game(config);
