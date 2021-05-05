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
  constructor(unit: Unit) {
    this.state = PLAYER_STATE.inMenu;
    this.unit = unit;
    this.unit.defaultVelocity = 100;
  }
  setPlayerState(state: PLAYER_STATE) {
    this.state = state;
  }
  onUnitCollision(units: Unit[]) {
    this.unit.setVelocity(0, 0);
  }
}
