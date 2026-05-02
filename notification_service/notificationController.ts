import { Request, Response } from "express";
import { getTopNotifications } from "./notificationService";
import { Log } from "../logging_middleware/logger";

export async function fetchNotifications(req: Request, res: Response) {
  try {
    await Log("backend", "info", "middleware", "Controller handling fetch notifications request");
    
    let n = 10;
    if (req.query.n) {
      if (req.query.n === 'all') {
        n = 100;
      } else {
        const parsed = parseInt(req.query.n as string, 10);
        if (!isNaN(parsed) && parsed > 0) {
          n = parsed;
        }
      }
    }

    const data = await getTopNotifications(n);
    await Log("backend", "info", "middleware", `Successfully retrieved top ${n} notifications in controller`);
    res.json(data);
  } catch (err: any) {
    console.error("Fetch notifications failed:", err);
    await Log("backend", "error", "middleware", `Failed to fetch notifications in controller: ${err.message || 'Unknown error'}`);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
}