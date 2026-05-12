import express from "express";

import {receive_msg} from "../controllers/msg_controller.js";

const router=express.Router();

router.post("/message", receive_msg);

export default router;