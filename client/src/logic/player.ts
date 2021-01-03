export enum PLAYER_STATE {
  inMenu = "inMenu",
  inGameMacro = "inGameMacro",
  inGameMezzo = "inGameMezzo",
  inGameMicro = "inGameMicro",
}

export default class Player {
  state: PLAYER_STATE;
  constructor() {
    this.state = PLAYER_STATE.inMenu;
  }
  setPlayerState(state: PLAYER_STATE) {
    this.state = state;
  }
}
