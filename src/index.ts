import http from 'node:http';

import { env } from './env.js';
import { createApp } from './app/index.js';
import { Server } from "socket.io";
import { initSocketModule } from './app/modules/socket/socket.module.js';
import { connectRedis } from './app/common/redis/redis.client.js';

async function main() {
  const PORT = +env.PORT;

  await connectRedis();

  const server = http.createServer(createApp());

  const io = new Server(server);
  initSocketModule(io);

  server.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT} `);
  });
}

main();