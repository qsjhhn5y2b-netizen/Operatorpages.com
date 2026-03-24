import { Router, type IRouter } from "express";
import healthRouter from "./health";
import republicRouter from "./republic";

const router: IRouter = Router();

router.use(healthRouter);
router.use(republicRouter);

export default router;
