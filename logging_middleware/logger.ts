import axios from "axios";

export async function Log(
    stack: "backend" | "frontend",
    level: "debug" | "info" | "warn" | "error" | "fatal",
    pkg: string,
    message: string
) {
    try {
        await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack,
                level,
                package: pkg,
                message,
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.BEARER_TOKEN}`
                }
            }
        );
    } catch (err) {
        console.error("Logging failed", err);
    }
}