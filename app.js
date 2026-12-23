const http = require("http");

const port = process.env.PORT || 3000;
let message = "Hello from Mehak wadhu mal - CI/CD! test branch";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`${message}\n`);
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});