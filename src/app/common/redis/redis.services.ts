import { env } from "../../../env.js";
import { publisher, redis, subscriber } from "./redis.client.js";
import { REDIS_CHECKBOX_STATE_KEY, REDIS_LAST_OPERATION_TIME_KEY } from "./redis.constants.js";

export const publish = async (channel: string, data: unknown) => {
  await publisher.publish(channel, JSON.stringify(data));
};

export const subscribe = async (channel: string, handler: (data: unknown) => void) => {
  await subscriber.subscribe(channel);

  subscriber.on('message', (incommingMessageChannel, data) => {
    if (incommingMessageChannel !== channel) return;
    handler(JSON.parse(data));
  });
};

export const unsubscribe = async (channel: string) => {
  await subscriber.unsubscribe(channel);
};

export const getCheckboxState = async () => {
  const existingState = await redis.get(REDIS_CHECKBOX_STATE_KEY);
  return existingState ? JSON.parse(existingState) : new Array(+env.NO_OF_CHECKBOXES).fill(false);
};

export const setCheckboxState = async (state) => {
  await redis.set(REDIS_CHECKBOX_STATE_KEY, JSON.stringify(state));
};

export const getLastOperationTime = async () => {
  const existingState = await redis.get(REDIS_LAST_OPERATION_TIME_KEY);
  return existingState ? JSON.parse(existingState) : {};
};

export const setLastOperationTime = async (lastOperationTime) => {
  await redis.set(REDIS_LAST_OPERATION_TIME_KEY, JSON.stringify(lastOperationTime));
};