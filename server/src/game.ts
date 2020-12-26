import * as Phaser from "phaser";

/* const players = {};

function preload() {
  this.load.image("ship", "assets/spaceShips_001.png");
  this.load.image("star", "assets/star_gold.png");
}

function create() {
  const scene = this;
  this.players = this.physics.add.group();

  this.scores = {
    blue: 0,
    red: 0,
  };

  this.star = this.physics.add.image(
    randomPosition(700),
    randomPosition(500),
    "star"
  );
  this.physics.add.collider(this.players);

  this.physics.add.overlap(this.players, this.star, function (star, player) {
    if (players[player.playerId].team === "red") {
      scene.scores.red += 10;
    } else {
      scene.scores.blue += 10;
    }
    scene.star.setPosition(randomPosition(700), randomPosition(500));
    io.emit("updateScore", scene.scores);
    io.emit("starLocation", { x: scene.star.x, y: scene.star.y });
  });

  io.on("connection", function (socket) {
    console.log("a user connected");

    players[socket.id] = {
      rotation: 0,
      x: Math.floor(Math.random() * 700) + 50,
      y: Math.floor(Math.random() * 500) + 50,
      playerId: socket.id,
      team: Math.floor(Math.random() * 2) == 0 ? "red" : "blue",
      input: {
        left: false,
        right: false,
        up: false,
      },
    };

    // add player to server
    addPlayer(scene, players[socket.id]);
    // send the players object to the new player
    socket.emit("currentPlayers", players);
    // update all other players of the new player
    socket.broadcast.emit("newPlayer", players[socket.id]);
    // send the star object to the new player
    socket.emit("starLocation", { x: scene.star.x, y: scene.star.y });
    // send the current scores
    socket.emit("updateScore", scene.scores);

    socket.on("disconnect", function () {
      console.log("user disconnected");
      // remove player from server
      removePlayer(scene, socket.id);
      // remove this player from our players object
      delete players[socket.id];
      // emit a message to all players to remove this player
      io.emit("user disconnect", socket.id);
    });

    // when a player moves, update the player data
    socket.on("playerInput", function (inputData) {
      handlePlayerInput(scene, socket.id, inputData);
    });
  });
}

function update() {
  this.players.getChildren().forEach((player) => {
    const input = players[player.playerId].input;
    if (input.left) {
      player.setAngularVelocity(-300);
    } else if (input.right) {
      player.setAngularVelocity(300);
    } else {
      player.setAngularVelocity(0);
    }

    if (input.up) {
      this.physics.velocityFromRotation(
        player.rotation + 1.5,
        200,
        player.body.acceleration
      );
    } else {
      player.setAcceleration(0);
    }

    players[player.playerId].x = player.x;
    players[player.playerId].y = player.y;
    players[player.playerId].rotation = player.rotation;
  });
  this.physics.world.wrap(this.players, 5);
  io.emit("playerUpdates", players);
}

function randomPosition(max) {
  return Math.floor(Math.random() * max) + 50;
}

function addPlayer(scene, playerInfo) {
  const player = scene.physics.add
    .image(playerInfo.x, playerInfo.y, "ship")
    .setOrigin(0.5, 0.5)
    .setDisplaySize(53, 40);
  player.setDrag(100);
  player.setAngularDrag(100);
  player.setMaxVelocity(200);
  player.playerId = playerInfo.playerId;
  scene.players.add(player);
}

function removePlayer(scene, playerId) {
  scene.players.getChildren().forEach((player) => {
    if (playerId === player.playerId) {
      player.destroy();
    }
  });
}

function handlePlayerInput(self, playerId, input) {
  self.players.getChildren().forEach((player) => {
    if (playerId === player.playerId) {
      players[player.playerId].input = input;
    }
  });
} */

const config = {
  type: Phaser.HEADLESS,
  parent: "phaser-example",
  width: 800,
  height: 600,
  physics: {
    default: "arcade",
    arcade: {
      debug: false,
      gravity: { y: 0 },
    },
  },
  scene: {
    preload: () => {
      console.log("server preloading...");
    },
    create: () => {
      console.log("server scene created");
    },
    update: () => {},
  },
  autoFocus: false,
};

const game = new Phaser.Game(config);

const domWindow: any = window;

domWindow.gameLoaded();
