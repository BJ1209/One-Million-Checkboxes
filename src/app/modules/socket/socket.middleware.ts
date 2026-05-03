import { Socket, type ExtendedError } from 'socket.io';
import { getLastOperationTime, setLastOperationTime } from '../../common/redis/redis.services.js';

export type TSocketMiddleware = (socket: Socket, next: (err?: ExtendedError) => void) => void;

export const checkOperationTime: TSocketMiddleware = async (socket, next) => {
  const lastOperationTime: Object = await getLastOperationTime();

  if (lastOperationTime[socket.id]) {
    const timeElapsed = Date.now() - lastOperationTime[socket.id];

    if (timeElapsed < 5 * 1000) {
      socket.emit("server:error", { error: "please wait!!" });
      return next(new Error('Too many requests') as ExtendedError);
    }
  }

  lastOperationTime[socket.id] = Date.now();
  await setLastOperationTime(lastOperationTime);
  next();
};