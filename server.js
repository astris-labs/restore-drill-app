// The drill's row read: GET / creates table items if it is missing and
// answers "rows: <n>". Any database error answers 503 with no row count.
const http = require("node:http");
const { Client } = require("pg");

const port = Number(process.env.PORT || 8080);

async function countRows() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query("create table if not exists items (id integer primary key, note text not null)");
    const result = await client.query("select count(*)::int as n from items");
    return result.rows[0].n;
  } finally {
    await client.end();
  }
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET") {
    res.writeHead(405).end();
    return;
  }
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "text/plain" }).end("ok");
    return;
  }
  if (req.url !== "/") {
    res.writeHead(404).end();
    return;
  }
  countRows().then(
    (n) => res.writeHead(200, { "content-type": "text/plain", "cache-control": "no-store" }).end(`rows: ${n}`),
    (error) => res.writeHead(503, { "content-type": "text/plain" }).end(`database error ${error.code || "unknown"}`),
  );
});

server.listen(port, "0.0.0.0");
process.on("SIGTERM", () => server.close(() => process.exit(0)));
