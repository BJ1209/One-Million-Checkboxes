import type { Request, Response } from 'express';
import { env } from "../../../env.js";
import APIResponse from '../../common/utils/api-response.js';

export const state = {
  checkboxes: new Array(+env.NO_OF_CHECKBOXES).fill(false)
};

export const getCheckboxes = (req: Request, res: Response) => {
  APIResponse.ok(res, "Checkboxes", { checkboxes: state.checkboxes });
};