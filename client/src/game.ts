const jsdomWindow: any = window;
const io = jsdomWindow.io;

import { GAME_EVENTS } from "../../server/src/engine/io";
import { IMapTiles } from "../../server/src/logic/worldMap";

import MainCamera from "./engine/mainCamera";

export default class ClientScene extends Phaser.Scene {
  socket: any;
  controls!: Phaser.Cameras.Controls.FixedKeyControl;
  mainCamera!: MainCamera;
  marker!: Phaser.GameObjects.Graphics;
  map!: Phaser.Tilemaps.Tilemap;
  mapGroundLayer!: Phaser.Tilemaps.TilemapLayer;
  constructor() {
    super("ClientScene");
  }

  preload() {
    console.log("client preloading...");
    this.load.image(
      "tiles",
      "../assets/tilesets/0x72-industrial-tileset-32px-extruded.png"
    );
  }
  create() {
    console.log("client scene created");
    this.socket = io();

    this.mainCamera = new MainCamera(this);

    this.socket.on(GAME_EVENTS.newMap, (mapTiles: IMapTiles) => {
      this.map = this.make.tilemap({
        data: mapTiles,
        tileWidth: 16,
        tileHeight: 16,
      });
      const tiles = this.map.addTilesetImage(
        "0x72-industrial-tileset-32px-extruded",
        "tiles"
      );

      this.mapGroundLayer = this.map.createLayer(0, tiles);
      this.mainCamera.setSceneBounds(this.map);
    });

    const cursors = this.input.keyboard.createCursorKeys();
    this.controls = new Phaser.Cameras.Controls.FixedKeyControl({
      camera: this.mainCamera.camera,
      left: cursors.left,
      right: cursors.right,
      up: cursors.up,
      down: cursors.down,
      speed: 0.5,
    });
    this.marker = this.add.graphics();
    this.marker.lineStyle(5, 0xffffff, 1);
    this.marker.strokeRect(0, 0, 16, 16);
    this.marker.lineStyle(3, 0xff4f78, 1);
    this.marker.strokeRect(0, 0, 16, 16);
  }
  update(time: any, delta: any) {
    this.controls.update(delta);

    const mouseWorldPoint = new Phaser.Math.Vector2();
    const mousePointer = this.input.activePointer.positionToCamera(
      this.cameras.main,
      mouseWorldPoint
    );

    // Place the marker in world space, but snap it to the tile grid. If we convert world -> tile and
    // then tile -> world, we end up with the position of the tile under the pointer
    if (this.mapGroundLayer) {
      const pointerTileXY = this.mapGroundLayer.worldToTileXY(
        mouseWorldPoint.x,
        mouseWorldPoint.y
      );
      const snappedWorldPoint = this.mapGroundLayer.tileToWorldXY(
        pointerTileXY.x,
        pointerTileXY.y
      );
      this.marker.setPosition(snappedWorldPoint.x, snappedWorldPoint.y);
      console.log(snappedWorldPoint.x, snappedWorldPoint.y);
    }
  }
}

const config = {
  type: Phaser.AUTO,
  parent: "phaser-example",
  zoom: 4,
  width: 200,
  height: 200,
  scene: ClientScene,
};

const game = new Phaser.Game(config);
/* 
//Client should continue to react to events even when window is unfocused
Game.init = function () {
  game.stage.disableVisibilityChange = true;
};

function preload() {
  this.load.image("ship", "assets/spaceShips_001.png");
  this.load.image("otherPlayer", "assets/enemyBlack5.png");
  this.load.image("star", "assets/sta`r_gold.png");
}

function create() {
  var self = this;
  this.players = this.add.group();

  this.socket.on("updateScore", function (scores) {
    self.blueScoreText.setText("Blue: " + scores.blue);
    self.redScoreText.setText("Red: " + scores.red);
  });

  this.socket.on("starLocation", function (starLocation) {
    if (!self.star) {
      self.star = self.add.image(starLocation.x, starLocation.y, "star");
    } else {
      self.star.setPosition(starLocation.x, starLocation.y);
    }
  });

  this.cursors = this.input.keyboard.createCursorKeys();
  this.leftKeyPressed = false;
  this.rightKeyPressed = false;
  this.upKeyPressed = false;

  this.blueScoreText = this.add.text(16, 16, "", {
    fontSize: "32px",
    fill: "#0000FF",
  });
  this.redScoreText = this.add.text(584, 16, "", {
    fontSize: "32px",
    fill: "#FF0000",
  });

  this.socket.on("currentPlayers", function (players) {
    Object.keys(players).forEach(function (id) {
      if (players[id].playerId === self.socket.id) {
        displayPlayers(self, players[id], "ship");
      } else {
        displayPlayers(self, players[id], "otherPlayer");
      }
    });
  });

  this.socket.on("newPlayer", function (playerInfo) {
    displayPlayers(self, playerInfo, "otherPlayer");
  });

  this.socket.on("user disconnect", function (playerId) {
    self.players.getChildren().forEach(function (player) {
      if (playerId === player.playerId) {
        player.destroy();
      }
    });
  });

  this.socket.on("playerUpdates", function (players) {
    Object.keys(players).forEach(function (id) {
      self.players.getChildren().forEach(function (player) {
        if (players[id].playerId === player.playerId) {
          player.setRotation(players[id].rotation);
          player.setPosition(players[id].x, players[id].y);
        }
      });
    });
  });
}

function update() {
  const left = this.leftKeyPressed;
  const right = this.rightKeyPressed;
  const up = this.upKeyPressed;

  if (this.cursors.left.isDown) {
    this.leftKeyPressed = true;
  } else if (this.cursors.right.isDown) {
    this.rightKeyPressed = true;
  } else {
    this.leftKeyPressed = false;
    this.rightKeyPressed = false;
  }

  if (this.cursors.up.isDown) {
    this.upKeyPressed = true;
  } else {
    this.upKeyPressed = false;
  }

  if (
    left !== this.leftKeyPressed ||
    right !== this.rightKeyPressed ||
    up !== this.upKeyPressed
  ) {
    this.socket.emit("playerInput", {
      left: this.leftKeyPressed,
      right: this.rightKeyPressed,
      up: this.upKeyPressed,
    });
  }
}

function displayPlayers(self, playerInfo, sprite) {
  const player = self.add
    .sprite(playerInfo.x, playerInfo.y, sprite)
    .setOrigin(0.5, 0.5)
    .setDisplaySize(53, 40);
  if (playerInfo.team === "blue") player.setTint(0x0000ff);
  else player.setTint(0xff0000);
  player.playerId = playerInfo.playerId;
  self.players.add(player);
}
 */
