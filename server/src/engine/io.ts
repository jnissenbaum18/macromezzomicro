import { Socket } from "socket.io";
import * as Phaser from "phaser";

import { Players } from "../logic/players";

export const EVENTS = {
  currentPlayers: "currentPlayers",
  newPlayer: "newPlayer",
  userDisconnect: "userDisconnect",
};

export default class IO {
  io: Socket;
  constructor(socket: Socket) {
    this.io = socket;
  }
  createEvents(players: Players) {
    this.io.on("connection", (socket) => {
      console.log("User connected");

      const player = players.addPlayer(socket.id);

      socket.emit(EVENTS.currentPlayers, players.playerMap);

      socket.broadcast.emit(EVENTS.newPlayer, player);
      socket.on("disconnect", () => {
        console.log("User disconnected");

        players.removePlayer(socket.id);

        socket.emit(EVENTS.userDisconnect, socket.id);
      });
    });
  }
}
