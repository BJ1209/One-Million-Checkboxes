import type { Server } from "socket.io";
import { REDIS_CHANNELS, getCheckboxState, publish, setCheckboxState, subscribe } from "../../common/redis/index.js";
import { checkOperationTime } from "./socket.middleware.js";

export async function registerSocketGateway(io: Server) {
  await subscribe(REDIS_CHANNELS.INTERNAL_SERVER_CHECKBOX_CHANGE, (data: any) => {
    io.emit("server:checkbox:changed", data);
  });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.use((_, next) => {
      checkOperationTime(socket, next);
    });

    socket.on("client:checkbox:changed", async (data) => {

      const state = await getCheckboxState();
      state[data.index] = data.checked;
      await setCheckboxState(state);

      await publish(REDIS_CHANNELS.INTERNAL_SERVER_CHECKBOX_CHANGE, data);
    });

  });
}