import * as PIXI from "pixi.js";
import Bump from "./utils/bump";
import Player from "./entities/player";

//Modules
const bump = new Bump(PIXI);

export const app = new PIXI.Application({
  width: 512,
  height: 512,
  antialias: true,
  transparent: false,
  resolution: 1,
});

let gameScene: PIXI.Container;
let gameContainer: PIXI.Graphics;
let player: Player;
let state: (delta?: any) => void;

const setup = () => {
  gameScene = new PIXI.Container();
  app.stage.addChild(gameScene);

  player = new Player(0, 0);

  gameScene.addChild(player.getGraphics());

  state = play;
  app.ticker.add((delta) => gameLoop(delta));
};

function gameLoop(delta: any) {
  state(delta);
}

function play(delta: any) {
  player.setX(player.x + player.vx);
  const playerHitContainer = bump.contain(player.getGraphics(), app.screen);
}

app.loader.load(setup);
