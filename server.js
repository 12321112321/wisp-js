import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

// Don't let clients reach internal network addresses
wisp.options.allow_private_ips = false;
wisp.options.allow_loopback_ips = false;

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("ok"); // used for health checks
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(Number(process.env.PORT) || 8080, "0.0.0.0");
