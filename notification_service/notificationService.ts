import axios from "axios";
import { Log } from "../logging_middleware/logger";

const PRIORITY: any = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export async function getTopNotifications(n: number = 10) {
  try {
    await Log("backend", "info", "utils", "Fetching notifications");

    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.BEARER_TOKEN}`,
        },
      }
    );

    let notifications = res.data.notifications;

    // Take only first 100
    notifications = notifications.slice(0, 100);

    // Add priority
    const processed = notifications.map((n: any) => ({
      ...n,
      priority: PRIORITY[n.Type],
    }));

    // Sort
    processed.sort((a: any, b: any) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return (
        new Date(b.Timestamp).getTime() -
        new Date(a.Timestamp).getTime()
      );
    });

    // Top n
    const result = processed.slice(0, n);

    await Log("backend", "info", "utils", "Processed notifications");

    return result;
  } catch (err) {
    await Log("backend", "error", "utils", "Error in processing");
    throw err;
  }
}