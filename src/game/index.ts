import "phaser";
import Player from "./entities/player";
import SelectionBox from "./engine/selectionBox";

export default class MainScene extends Phaser.Scene {
  player!: Player;
  constructor() {
    super("MainScene");
  }

  preload() {
    this.load.image("target", "assets/demoscene/ball.png");
    this.load.image("background", "assets/skies/underwater1.png");
    Player.preload(this);
  }

  create() {
    this.physics.world.setBounds(0, 0, 1600, 1200);

    const background = this.add.image(800, 600, "background");
    this.player = new Player(this, 200, 400, "player_handgun");
    this.player.create();
    background.setOrigin(0.5, 0.5).setDisplaySize(1600, 1200);

    const selectionBox = new SelectionBox(this);
    selectionBox.create();
  }
  update() {
    this.player.update();
  }
}

const config = {
  type: Phaser.AUTO,
  backgroundColor: "#125555",
  width: 800,
  height: 600,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: true,
    },
  },
  scene: MainScene,
};

export const game = new Phaser.Game(config);
