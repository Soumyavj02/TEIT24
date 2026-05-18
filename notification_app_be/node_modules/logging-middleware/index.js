const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsImV4cCI6MTc3OTEwMjQ4NiwiaWF0IjoxNzc5MTAxNTg2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMWYyYjhjNTUtMTBhMC00ZTlkLTkzM2QtYTZhMDUxNjE1ZjMwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic291bXlhIHZpamF5a3VtYXIganV3YXRrYXIiLCJzdWIiOiJjNjM3MmU1Mi1mZDMxLTRkNTAtYTUyMi1hNzYzNGFhMzU3NjcifSwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsIm5hbWUiOiJzb3VteWEgdmlqYXlrdW1hciBqdXdhdGthciIsInJvbGxObyI6InRlaXQyNCIsImFjY2Vzc0NvZGUiOiJmekVRU1EiLCJjbGllbnRJRCI6ImM2MzcyZTUyLWZkMzEtNGQ1MC1hNTIyLWE3NjM0YWEzNTc2NyIsImNsaWVudFNlY3JldCI6Inl6bXhSUER6cXREWkJYUUYifQ.70mihV_vhOiewLe3fo-D_YW-Vw-n-YFG8XXrcLkI2Bg";
const LOG_API_URL = "http://4.224.186.213/evaluation-service/logs";

export async function Log(stack, level, pkg, message) {
  try {

    const url = new URL(LOG_API_URL).toString();

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN.trim()}`,
      },
      body: JSON.stringify({
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: pkg.toLowerCase(),
        message: message,
      }),
    });

    const data = await response.json();
    if (response.ok) {
      console.log(`[Remote Log Success] LogID: ${data.logID}`);
    } else {
      console.error("[Remote Log Failed]:", data);
    }
  } catch (error) {
    console.error("[Remote Log Error]:", error.message);
  }
}
