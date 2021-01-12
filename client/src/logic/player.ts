import Unit from "../engine/unit";
export enum PLAYER_STATE {
  inMenu = "inMenu",
  inGameMacro = "inGameMacro",
  inGameMezzo = "inGameMezzo",
  inGameMicro = "inGameMicro",
}

export default class Player {
  state: PLAYER_STATE;
  unit: Unit;
  playerVelocity: number;
  constructor(unit: Unit) {
    this.state = PLAYER_STATE.inMenu;
    this.unit = unit;
    this.playerVelocity = 100;
  }
  setPlayerState(state: PLAYER_STATE) {
    this.state = state;
  }
}
