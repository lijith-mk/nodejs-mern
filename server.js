const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {
  let filePath = "";

  // Routing
  if (req.url === "/" || req.url === "/home") {
    filePath = path.join(__dirname, "pages", "home.html");
    res.writeHead(200, { "Content-Type": "text/html" });
  } 
  else if (req.url === "/about") {
    filePath = path.join(__dirname, "pages", "about.html");
    res.writeHead(200, { "Content-Type": "text/html" });
  } 
  else if (req.url === "/contact") {
    filePath = path.join(__dirname, "pages", "contact.html");
    res.writeHead(200, { "Content-Type": "text/html" });
  } 
  else {
    filePath = path.join(__dirname, "pages", "404.html");
    res.writeHead(404, { "Content-Type": "text/html" });
  }

  // Read file
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Server Error");
    } else {
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});