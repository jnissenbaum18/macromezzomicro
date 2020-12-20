import { app } from "./game";

function component() {
  const element = document.createElement("div");

  element.innerHTML = "MacroMezzoMicro";

  return element;
}

document.body.appendChild(component());
document.body.appendChild(app.view);
