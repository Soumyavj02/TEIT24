import { Log } from "logging-middleware";
import axios from "axios";
// ─── CONFIGURATION CONFIG ───
const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsImV4cCI6MTc3OTEwMjQ4NiwiaWF0IjoxNzc5MTAxNTg2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMWYyYjhjNTUtMTBhMC00ZTlkLTkzM2QtYTZhMDUxNjE1ZjMwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic291bXlhIHZpamF5a3VtYXIganV3YXRrYXIiLCJzdWIiOiJjNjM3MmU1Mi1mZDMxLTRkNTAtYTUyMi1hNzYzNGFhMzU3NjcifSwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsIm5hbWUiOiJzb3VteWEgdmlqYXlrdW1hciBqdXdhdGthciIsInJvbGxObyI6InRlaXQyNCIsImFjY2Vzc0NvZGUiOiJmekVRU1EiLCJjbGllbnRJRCI6ImM2MzcyZTUyLWZkMzEtNGQ1MC1hNTIyLWE3NjM0YWEzNTc2NyIsImNsaWVudFNlY3JldCI6Inl6bXhSUER6cXREWkJYUUYifQ.70mihV_vhOiewLe3fo-D_YW-Vw-n-YFG8XXrcLkI2Bg";
const NOTIFICATION_API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

// Weight: Placement > Result > Event
const TYPE_WEIGHTS = {
  placement: 3,
  result: 2,
  event: 1,
};

async function fetchAndProcessPriorityNotifications() {



  // 1. Fire initialization middleware log
  await Log(
    "backend",
    "info",
    "handler",
    "Initializing Priority Inbox notification calculation.",
  );

    try {
      

        const cleanToken = ACCESS_TOKEN.replace(/\s+/g, "").trim();
        const cleanUrl = NOTIFICATION_API_URL.trim();
    // 2. Fetch notifications 
const response = await axios.get(cleanUrl, {
  headers: {
    Authorization: `Bearer ${cleanToken}`,
    "Content-Type": "application/json",
  },
});

    

const notifications = response.data.notifications || [];

    await Log(
      "backend",
      "debug",
      "handler",
      `Successfully pulled ${notifications.length} notifications from test server.`,
    );

    // 3. Sort logic combining Weight and Recency
    const sortedNotifications = notifications.sort((a, b) => {
      const weightA = TYPE_WEIGHTS[a.Type.toLowerCase()] || 0;
      const weightB = TYPE_WEIGHTS[b.Type.toLowerCase()] || 0;

      // Primary check: Sort by Type Weight descending
      if (weightB !== weightA) {
        return weightB - weightA;
      }

      // Secondary check: Newest first
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    // 4.Top 10 results
    const top10Notifications = sortedNotifications.slice(0, 10);

    // 5. Output the results e
    console.log("\n__________________________________________________");
    console.log(
      `TOP 10 PRIORITY INBOX NOTIFICATIONS (Total Found: ${notifications.length})`,
    );
    console.log("__________________________________________________");
    console.table(
      top10Notifications.map((n, index) => ({
        Rank: index + 1,
        ID: n.ID.slice(0, 8) + "...",
        Type: n.Type,
        Message: n.Message,
        Timestamp: n.Timestamp,
      })),
    );
    console.log("__________________________________________________\n");

    await Log(
      "backend",
      "info",
      "handler",
      "Successfully processed and displayed top 10 priority notifications.",
    );
  } catch (error) {
   const errorMsg = error.response
     ? JSON.stringify(error.response.data)
     : error.message;
   console.error("Critical Execution Error Details:", errorMsg);
  }
}

// Fire the runner
fetchAndProcessPriorityNotifications();
