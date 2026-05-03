import type { Server } from "socket.io";
import { state } from "../checkboxes/checkboxes.controllers.js";

export function registerSocketGateway(io: Server) {
  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("client:checkbox:changed", (data) => {
      console.log(`[Socket:${socket.id}]:client:checkbox:changed`, data);
      state.checkboxes[Number(data.index)] = data.checked;
      io.emit("server:checkbox:changed", data );
    });

  });
}