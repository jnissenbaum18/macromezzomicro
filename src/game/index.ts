import * as PIXI from "pixi.js";
import Bump from "./utils/bump";

//Aliases
const Graphics = PIXI.Graphics,
  Container = PIXI.Container;

//Modules
const bump = new Bump(PIXI);

export const app = new PIXI.Application({
  width: 512,
  height: 512,
  antialias: true,
  transparent: false,
  resolution: 1,
});

app.loader.load(setup);

let gameScene: PIXI.Container,
  player: PIXI.Graphics,
  state: (delta?: any) => void;

function setup() {
  gameScene = new Container();
  app.stage.addChild(gameScene);

  player = new Graphics()
    .beginFill(0x66ccff)
    .lineStyle(4, 0xff3300, 1)
    .drawRect(10, 10, 10, 10)
    .endFill();
  gameScene.addChild(player);

  state = play;

  app.ticker.add((delta) => gameLoop(delta));
}

function gameLoop(delta: any) {
  state(delta);
}

function play(delta: any) {
  player.x += 1;
  console.log(app.stage.height);
  const playerHitContainer = bump.contain(player, {
    x: 0,
    y: 0,
    width: 20,
    height: 512,
  });
}
