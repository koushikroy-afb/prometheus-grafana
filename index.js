const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Enable default system metrics (CPU, memory, etc.)
client.collectDefaultMetrics();

// Custom metrics
const requestCounter = new client.Counter({
  name: "myapp_requests_total",
  help: "Total number of requests",
});

const apiCounter = new client.Counter({
  name: "myapp_api_hits_total",
  help: "Total number of hits to /api/data",
});

// Hardcoded API
app.get("/api/data", (req, res) => {
  requestCounter.inc();
  apiCounter.inc();

  res.json({
    message: "Hello from Node.js API",
    data: {
      name: "John",
      role: "Developer",
      value: 12345,
    },
  });
});

// Metrics endpoint for Prometheus
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

// Root route
app.get("/", (req, res) => {
  requestCounter.inc();
  res.send("Node.js App Running ✅  | Visit /api/data and /metrics");
});

app.listen(PORT, () => {
  console.log(`✅ App running on http://localhost:${PORT}`);
});