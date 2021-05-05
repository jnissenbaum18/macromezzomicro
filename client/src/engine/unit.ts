import * as Phaser from "phaser";

export interface IUnitConfig {
  name: string;
  textureKey: string;
  spawnX: number;
  spawnY: number;
}

export default class Unit {
  scene: Phaser.Scene;
  sprite: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  container: Phaser.GameObjects.Container &
    Phaser.Types.Physics.Arcade.GameObjectWithDynamicBody;
  outline: Phaser.GameObjects.Graphics;
  name: string;
  private _isSelected: boolean;
  private _xVelocity: number;
  private _yVelocity: number;
  private _defaultVelocity: number;
  constructor(scene: Phaser.Scene, config: IUnitConfig) {
    const { name, textureKey, spawnX, spawnY } = config;
    this.scene = scene;
    this.name = name;

    //Once the sprite is added to the container, the sprite
    //x/y position will be relative to the container
    this.sprite = scene.physics.add
      .sprite(0, 0, textureKey, 0)
      .setMaxVelocity(400, 400)
      .setName(name);

    this.outline = scene.add.graphics();
    this.outline.lineStyle(2, 0x00ff00, 1);
    var tl = this.sprite.getTopLeft(undefined, true);
    var tr = this.sprite.getTopRight(undefined, true);
    var bl = this.sprite.getBottomLeft(undefined, true);
    var br = this.sprite.getBottomRight(undefined, true);

    this.outline.lineStyle(2, 0x00ff00, 1);
    this.outline.lineBetween(tl.x - 10, tl.y - 10, tr.x + 10, tr.y - 10);
    this.outline.lineBetween(tl.x - 10, tl.y - 10, bl.x - 10, bl.y + 10);
    this.outline.lineBetween(tr.x + 10, tr.y - 10, br.x + 10, br.y + 10);
    this.outline.lineBetween(bl.x - 10, bl.y + 10, br.x + 10, br.y + 10);

    this._isSelected = false;

    //Necessary to override the type because we first create a container and then
    //give it the arcade physics property after creation
    this.container = this.scene.add.container(spawnX, spawnY, [
      this.sprite,
      this.outline,
    ]) as Phaser.GameObjects.Container &
      Phaser.Types.Physics.Arcade.GameObjectWithDynamicBody;
    this.container.setName(name);

    this.scene.physics.world.enable(this.container, 0); //DYNAMIC_BODY = 0, STATIC_BODY = 1

    this.container.setSize(64, 64);
    this._xVelocity = 0;
    this._yVelocity = 0;
    this._defaultVelocity = 0;
  }
  set defaultVelocity(velocity: number) {
    this._defaultVelocity = velocity;
  }
  get defaultVelocity() {
    return this._defaultVelocity;
  }
  setVelocity(xVelocity?: number | null, yVelocity?: number | null) {
    if (typeof xVelocity !== "number") {
      xVelocity = this._xVelocity;
    }
    if (typeof yVelocity !== "number") {
      yVelocity = this._yVelocity;
    }
    this.container.body.setVelocity(xVelocity, yVelocity);
    this._xVelocity = xVelocity;
    this._yVelocity = yVelocity;

    //ToDo: normalize velocity
  }
  get xVelocity() {
    return this._xVelocity;
  }
  get yVelocity() {
    return this._yVelocity;
  }
  get isSelected() {
    return this._isSelected;
  }
  set isSelected(isSelected: boolean) {
    this._isSelected = isSelected;
  }
  update() {
    this.outline.setVisible(this._isSelected);
  }
}
