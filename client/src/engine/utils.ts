import * as Phaser from "phaser";
import Unit from "./unit";

export function findUnitFromObject(
  gameObject:
    | Phaser.GameObjects.GameObject
    | Phaser.Types.Physics.Arcade.GameObjectWithBody,
  units: Unit[]
): Unit | null {
  if (!gameObject || !gameObject.name) {
    //ToDo: implement a better method for determining if an object is a unit or not
    console.error(
      "Could not find game object from units. Object: ",
      gameObject
    );
    return null;
  }
  return units.find((unit) => unit.name === gameObject.name) || null;
}
