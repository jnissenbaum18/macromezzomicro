const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { ITiledMap } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";
import MainMap from "./engine/mainMap";
import PlayerControls from "./engine/playerControls";
import Unit, { IUnitConfig } from "./engine/unit";
import Player, { PLAYER_STATE } from "./logic/player";
import Minion from "./logic/minion";
import MapPhysics from "../../server/src/engine/mapPhysics";
import { findUnitFromObject } from "./engine/utils";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  mainCamera!: MainCamera;
  mainMap!: MainMap;
  player!: Player;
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

    const minions = spawnMinions(this);
    const minionUnits = minions.map((minion) => minion.unit);

    this.units = [playerUnit, ...minionUnits];
    const unitContainers = this.units.map(({ container }) => container);

    //All units collide with each other
    this.physics.add.collider(
      playerUnit.container,
      unitContainers,
      (
        playerContainer: Phaser.Types.Physics.Arcade.GameObjectWithBody,
        collidedContainer
      ) => {
        console.log(playerContainer, collidedContainer);
        const playerUnit = findUnitFromObject(playerContainer, this.units);
        const collidedUnit = findUnitFromObject(collidedContainer, this.units);
        playerUnit?.setVelocity(0, 0);
        collidedUnit?.setVelocity(0, 0);
      }
    );
    //Init engine
    this.socket = io();
    this.mainCamera = new MainCamera(this);

    this.player.setPlayerState(PLAYER_STATE.inGameMicro);

    //Establish IO connection and generate game
    this.socket.on(GAME_EVENTS.newMap, (mapTiles: ITiledMap) => {
      this.mainMap = new MainMap(this, mapTiles);
      this.mainCamera.setSceneBounds(this.mainMap.map);

      this.playerControls = new PlayerControls(
        this,
        this.mainCamera,
        this.player,
        this.mainMap,
        this.units
      );

      this.playerControls.create();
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
  width: 800,
  height: 800,
  scene: ClientScene,
};

const game = new Phaser.Game(config);
