const ACCESS_TOKEN = "fzEQSQ";
const LOG_API_URL =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsImV4cCI6MTc3OTA5NzYwNiwiaWF0IjoxNzc5MDk2NzA2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZWU1YzY3Y2YtMTY1Ny00ODViLThmOTEtNzE0MDgwNmZhNGNlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic291bXlhIHZpamF5a3VtYXIganV3YXRrYXIiLCJzdWIiOiJjNjM3MmU1Mi1mZDMxLTRkNTAtYTUyMi1hNzYzNGFhMzU3NjcifSwiZW1haWwiOiJzb3VteWFqdXdhdGthcjA1QGdtYWlsLmNvbSIsIm5hbWUiOiJzb3VteWEgdmlqYXlrdW1hciBqdXdhdGthciIsInJvbGxObyI6InRlaXQyNCIsImFjY2Vzc0NvZGUiOiJmekVRU1EiLCJjbGllbnRJRCI6ImM2MzcyZTUyLWZkMzEtNGQ1MC1hNTIyLWE3NjM0YWEzNTc2NyIsImNsaWVudFNlY3JldCI6Inl6bXhSUER6cXREWkJYUUYifQ.VtXwUZ_9buQ34A04ng0E4y7zCPjBRSdwiooYKtvkzF0";

export async function Log(stack, level, pkg, message) {
  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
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
