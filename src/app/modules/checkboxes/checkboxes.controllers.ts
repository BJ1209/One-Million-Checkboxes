import type { Request, Response } from 'express';
import APIResponse from '../../common/utils/api-response.js';
import { getCheckboxState } from '../../common/redis/index.js';

export const getCheckboxes = async (req: Request, res: Response) => {
  const checkboxes = await getCheckboxState();
  APIResponse.ok(res, "Checkboxes", { checkboxes });
};