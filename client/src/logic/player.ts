import PlayerPhysics from "../engine/playerPhysics";
export enum PLAYER_STATE {
  inMenu = "inMenu",
  inGameMacro = "inGameMacro",
  inGameMezzo = "inGameMezzo",
  inGameMicro = "inGameMicro",
}

export default class Player {
  state: PLAYER_STATE;
  playerPhysics: PlayerPhysics;
  playerVelocity: number;
  constructor(playerPhysics: PlayerPhysics) {
    this.state = PLAYER_STATE.inMenu;
    this.playerPhysics = playerPhysics;
    this.playerVelocity = 100;
  }
  setPlayerState(state: PLAYER_STATE) {
    this.state = state;
  }
}
