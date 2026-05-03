import { Router } from 'express';
import * as controllers from './checkboxes.controllers.js';

const router = Router();

router.get("/", controllers.getCheckboxes);

export default router;
