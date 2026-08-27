const http = require("http");

const port =
  Number(
    process.env.PORT ||
    3000
  );

const host =
  "0.0.0.0";

const server =
  http.createServer(
    (req, res) => {
      const payload = {
        ok: true,
        application:
          "Host Nuvem Git Sample",
        runtime:
          "node",
        version:
          "1.0.0",
        path:
          req.url,
        timestamp:
          new Date().toISOString()
      };

      res.writeHead(
        200,
        {
          "content-type":
            "application/json; charset=utf-8"
        }
      );

      res.end(
        JSON.stringify(payload)
      );
    }
  );

server.listen(
  port,
  host,
  () => {
    console.log(
      `Host Nuvem Git Sample ouvindo em ${host}:${port}`
    );
  }
);