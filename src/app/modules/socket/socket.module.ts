import type { Server } from "socket.io";
import { registerSocketGateway } from "./socket.gateway.js";

export function initSocketModule(io: Server) {
  registerSocketGateway(io);
}