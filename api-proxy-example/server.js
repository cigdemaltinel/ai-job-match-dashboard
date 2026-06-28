const http = require("http");

const PORT = Number(process.env.PORT || 8787);
const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
const COUNTRY = process.env.ADZUNA_COUNTRY || "gb";

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

function mapAdzunaJob(job) {
  return {
    id: job.id,
    title: job.title,
    company: job.company?.display_name || "Unknown company",
    location: job.location?.display_name || "Remote / Not specified",
    description: job.description || "",
    url: job.redirect_url,
  };
}

async function handleJobs(req, res, url) {
  if (!ADZUNA_APP_ID || !ADZUNA_APP_KEY) {
    sendJson(res, 500, { error: "ADZUNA_APP_ID and ADZUNA_APP_KEY are required." });
    return;
  }

  const query = url.searchParams.get("query") || "Senior Full Stack Developer .NET React";
  const apiUrl = new URL(`https://api.adzuna.com/v1/api/jobs/${COUNTRY}/search/1`);
  apiUrl.searchParams.set("app_id", ADZUNA_APP_ID);
  apiUrl.searchParams.set("app_key", ADZUNA_APP_KEY);
  apiUrl.searchParams.set("results_per_page", "10");
  apiUrl.searchParams.set("what", query);
  apiUrl.searchParams.set("content-type", "application/json");

  const response = await fetch(apiUrl);
  if (!response.ok) {
    sendJson(res, response.status, { error: `Adzuna returned HTTP ${response.status}` });
    return;
  }

  const data = await response.json();
  sendJson(res, 200, { results: (data.results || []).map(mapAdzunaJob) });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/jobs") {
    try {
      await handleJobs(req, res, url);
    } catch (error) {
      sendJson(res, 500, { error: error.message });
    }
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`Job API proxy running on http://localhost:${PORT}`);
});
