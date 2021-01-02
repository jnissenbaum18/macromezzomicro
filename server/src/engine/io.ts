import { Socket } from "socket.io";
import * as Phaser from "phaser";

import Players from "../logic/players";
import { IMapTiles } from "../logic/worldMap";

export const GAME_EVENTS = {
  currentPlayers: "currentPlayers",
  newPlayer: "newPlayer",
  userDisconnect: "userDisconnect",
  playerInput: "playerInput",
  updatePlayers: "updatePlayers",
  newMap: "newMap",
};

export const IO_EVENTS = {
  connection: "connection",
  disconnect: "disconnect",
};

export default class IO {
  io: Socket;
  constructor(socket: Socket) {
    this.io = socket;
  }
  createEvents(players: Players, worldMap: IMapTiles) {
    this.io.on(IO_EVENTS.connection, (socket: Socket) => {
      console.log("User connected");

      this.onConnect(socket, players);
      this.onMapCreation(socket, worldMap);
      this.onPlayerInput(socket, players);
      this.onDisconnect(socket, players);
    });
  }
  onConnect(socket: Socket, players: Players) {
    const player = players.addPlayer(socket.id);

    socket.emit(GAME_EVENTS.currentPlayers, players.playerMap);

    socket.broadcast.emit(GAME_EVENTS.newPlayer, player);
  }
  onDisconnect(socket: Socket, players: Players) {
    socket.on(IO_EVENTS.disconnect, () => {
      console.log("User disconnected");

      players.removePlayer(socket.id);

      this.io.emit(GAME_EVENTS.userDisconnect, socket.id);
    });
  }
  onMapCreation(socket: Socket, worldMap: IMapTiles) {
    socket.emit(GAME_EVENTS.newMap, worldMap);
  }
  onPlayerInput(socket: Socket, players: Players) {
    socket.on(GAME_EVENTS.playerInput, (inputData) => {
      players.handlePlayerInput(socket.id, inputData);
    });
  }
  onUpdatePlayers(players: Players) {
    this.io.emit(GAME_EVENTS.updatePlayers, players);
  }
}
