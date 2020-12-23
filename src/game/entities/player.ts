export default class Player extends Phaser.Physics.Arcade.Sprite {
  inputKeys: any;
  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string | Phaser.Textures.Texture,
    frame?: string | number
  ) {
    super(scene, x, y, texture, frame);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }
  static preload(scene: Phaser.Scene) {
    scene.load.spritesheet(
      "player_handgun",
      "assets/sprites/player_handgun.png",
      {
        frameWidth: 66,
        frameHeight: 60,
      }
    );
  }
  create() {
    this.setOrigin(0.5, 0.5).setDisplaySize(132, 120);
    // .setCollideWorldBounds(true)
    // .setDrag(500, 500);
    // Creates object for input with WASD kets
    this.inputKeys = this.scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });
  }
  update() {
    const speed = 200;
    let playerVelocity = new Phaser.Math.Vector2();
    if (this.inputKeys.up.isDown) {
      playerVelocity.y = -1;
    }
    // if (this.inputKeys.up.isUp) {
    //   this.player.setAccelerationY(0);
    // }
    if (this.inputKeys.down.isDown) {
      playerVelocity.y = 1;
    }
    // if (this.inputKeys.down.isUp) {
    //   this.player.setAccelerationY(0);
    // }
    if (this.inputKeys.left.isDown) {
      playerVelocity.x = -1;
    }
    // if (this.inputKeys.left.isUp) {
    //   this.player.setAccelerationX(0);
    // }
    if (this.inputKeys.right.isDown) {
      playerVelocity.x = 1;
    }
    // if (this.inputKeys.right.isUp) {
    //   this.player.setAccelerationX(0);
    // }
    playerVelocity.normalize();
    playerVelocity.scale(speed);
    this.setVelocity(playerVelocity.x, playerVelocity.y);
  }
}
