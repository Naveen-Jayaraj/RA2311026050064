import express from "express";
import { fetchNotifications } from "../notification_service/notificationController";

const router = express.Router();

router.get("/notifications", fetchNotifications);

export default router;