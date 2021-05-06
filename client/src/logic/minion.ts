import Unit from "../engine/unit";

export default class Minion {
  unit: Unit;
  constructor(unit: Unit) {
    this.unit = unit;
    this.unit.defaultVelocity = 100;
  }
  onCollision(units: Unit[]) {
    this.unit.setVelocity(0, 0);
  }
}
