import express from "express";
import client from "prom-client";

const app = express();
const register = new client.Registry();

// Collect basic Node.js metrics (CPU, memory, event loop…)
client.collectDefaultMetrics({ register });

// Custom metric (optional)
const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP requests",
  labelNames: ["method", "route", "status"]
});
register.registerMetric(httpRequests);

// Count requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequests.inc({
      method: req.method,
      route: req.path,
      status: res.statusCode
    });
  });
  next();
});

// Your main app route
app.get("/", (req, res) => {
  res.send("Hello! App is running.");
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  console.log("Metrics at http://localhost:3000/metrics");
});
