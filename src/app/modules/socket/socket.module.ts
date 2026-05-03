import type { Server } from "socket.io";
import { registerSocketGateway } from "./socket.gateway.js";

export async function initSocketModule(io: Server) {
  await registerSocketGateway(io);
}