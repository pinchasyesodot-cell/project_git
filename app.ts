import http from "http";
import fs from "fs";
import { config } from "dotenv";
import { getPrimeNumbers, validateNumberPrime } from "./servise.js";
config();

const configPort = fs.readFileSync("tsconfig.json", "utf-8");

const port = process.env.SERVER_PORT || JSON.parse(configPort).port;

const server = http.createServer(
  (req: http.IncomingMessage, res: http.ServerResponse): void => {
    req.setEncoding("utf-8");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.statusCode = 200;
    if (req.url === "/api/numbers/prime/validate" && req.method === "POST") {
      req.on("data", (chunk) => {
        const isPrime = validateNumberPrime(JSON.parse(chunk).number);
        isPrime === true ? (res.statusCode = 200) : (res.statusCode = 400);
        res.end(JSON.stringify({ message: isPrime }));
      });
    }
    const parsedUrl = new URL(req.url!, `http://${req.headers.host}`);
    if (parsedUrl.pathname === "/api/numbers/prime" && req.method === "GET") {
      const amount = Number(parsedUrl.searchParams.get("amount"));
      const [primes, time] = getPrimeNumbers(amount);
      res.statusCode = 200;
      res.end(JSON.stringify({ numbers: primes, time }));
    } else {
      res.statusCode = 404;
      res.end("not found");
    }
  }
);

server.listen(port, () => {
  console.log(`server runing on http://localhost:${port}`);
});
