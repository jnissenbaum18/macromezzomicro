import * as PIXI from "pixi.js";

export default class Keyboard {
  value: string;
  isDown: boolean;
  isUp: boolean;
  onPress: () => any;
  onRelease: () => any;
  constructor(value: string, onPress: () => any, onRelease: () => any) {
    this.value = value;
    this.isDown = false;
    this.isUp = true;
    this.onPress = onPress;
    this.onRelease = onRelease;

    window.addEventListener("keydown", this.downHandler, false);
    window.addEventListener("keyup", this.upHandler, false);
  }
  downHandler = (event: KeyboardEvent) => {
    console.log("down");
    if (event.key === this.value) {
      if (this.isUp && this.onPress) {
        this.onPress();
      }
      event.preventDefault();
      this.isDown = true;
      this.isUp = false;
    }
  };
  upHandler = (event: KeyboardEvent) => {
    if (event.key === this.value) {
      if (this.isDown && this.onRelease) {
        this.onRelease();
      }
      event.preventDefault();
      this.isDown = false;
      this.isUp = true;
    }
  };
  unsubscribe = () => {
    window.removeEventListener("keydown", this.downHandler);
    window.removeEventListener("keyup", this.upHandler);
  };
}
