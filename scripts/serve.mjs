// 本機靜態伺服器，不需安裝套件。
// 用法：node scripts/serve.mjs [資料夾] [埠]，預設為專案根目錄與 8000。
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(process.argv[2] ?? fileURLToPath(new URL("..", import.meta.url)));
const port = Number(process.argv[3] ?? 8000);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

function send(response, status, body, headers = {}) {
  response.writeHead(status, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-cache", ...headers });
  response.end(body);
}

const server = createServer(async (request, response) => {
  try {
    const { pathname, search } = new URL(request.url, "http://localhost");
    let file = resolve(root, `.${decodeURIComponent(pathname)}`);
    const inside = relative(root, file);
    // 不送出資料夾以外的檔案，也不送 .git 等隱藏檔。
    if (inside.split(sep).some((part) => part.startsWith("."))) {
      return send(response, 403, "403");
    }
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith("/")) return send(response, 301, "", { location: `${pathname.replace(/^\/+/, "/")}/${search}` });
      file = join(file, "index.html");
    }
    return send(response, 200, await readFile(file), {
      "content-type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
    });
  } catch (error) {
    return error instanceof URIError ? send(response, 400, "400") : send(response, 404, "404");
  }
});

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `埠 ${port} 已被使用，請換一個，例如：node scripts/serve.mjs . 8080` : error.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () => console.log(`${root}\nhttp://127.0.0.1:${port}/\n按 Ctrl+C 停止`));
