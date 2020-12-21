import * as PIXI from "pixi.js";
import Keyboard from "../utils/keyboard";

export default class Player {
  public graphic: PIXI.Graphics;
  public x: number;
  public y: number;
  public vx: number;
  public vy: number;
  constructor(x: number, y: number) {
    this.graphic = new PIXI.Graphics()
      .beginFill(0x66ccff)
      .lineStyle(4, 0xff3300, 1)
      .drawRect(0, 0, 10, 10)
      .endFill();
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.setKeyboardControls();
  }
  private setKeyboardControls() {
    const arrowRight = new Keyboard(
      "ArrowRight",
      () => {
        this.setX(this.x + 1);
      },
      () => {}
    );
  }
  public getGraphics() {
    return this.graphic;
  }
  public update() {
    this.x += this.vx;
    this.y += this.vy;
    this.graphic.x = this.x;
    this.graphic.y = this.y;
  }
  public setX(position: number) {
    this.x = position;
    this.graphic.x = this.x;
  }
  public setY(position: number) {
    this.y = position;
    this.graphic.y = this.y;
  }
  public setVX(velocity: number) {
    this.vx = velocity;
  }
  public setVY(velocity: number) {
    this.vy = velocity;
  }
}
