import path from 'node:path';

import express from 'express';
import APIResponse from './common/utils/api-response.js';
import checkboxRouter from './modules/checkboxes/checkboxes.routes.js';

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(path.resolve("public")));

  app.use((req, _, next) => {
    console.log(req.method, req.host, req.url);
    next();
  });

  app.get("/health", (_, res) => {
    APIResponse.ok(res, "Server is healthy", { healthy: true });
  });

  app.use("/checkboxes", checkboxRouter);

  return app;
}
