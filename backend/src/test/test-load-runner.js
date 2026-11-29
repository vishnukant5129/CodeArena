// Node.js Load Tester matching k6 parameters (100 req/sec for 30s)
import http from "http";

const URL = "http://localhost:5000/api/test-load";
const RATE = 100; // 100 req/sec
const DURATION_SEC = 30;

let totalSent = 0;
let success200 = 0;
let failed = 0;

console.log(`🚀 Starting load test on ${URL}`);
console.log(`Target: ${RATE} req/sec for ${DURATION_SEC} seconds\n`);

const startTime = Date.now();

const interval = setInterval(() => {
  const elapsed = (Date.now() - startTime) / 1000;
  if (elapsed >= DURATION_SEC) {
    clearInterval(interval);
    setTimeout(() => {
      console.log(`\n========================================`);
      console.log(`📊 LOAD TEST RESULTS`);
      console.log(`========================================`);
      console.log(`Total Requests Sent : ${totalSent}`);
      console.log(`Status 200 OK      : ${success200} ✅`);
      console.log(`Failed / Non-200   : ${failed} ❌`);
      console.log(`Duration           : ${DURATION_SEC}s`);
      console.log(`Avg Throughput     : ${(success200 / DURATION_SEC).toFixed(2)} req/sec`);
      console.log(`========================================\n`);
      process.exit(0);
    }, 1000);
    return;
  }

  // Send 100 requests per second batch
  for (let i = 0; i < RATE; i++) {
    totalSent++;
    const req = http.get(URL, (res) => {
      if (res.statusCode === 200) {
        success200++;
      } else {
        failed++;
      }
    });

    req.on("error", () => {
      failed++;
    });

    req.end();
  }
}, 1000);
