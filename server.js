const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3001;

let cameras = [
    { id: "1", name: "Canon", memory: 32000, zoom: 10 },
    { id: "2", name: "Nikon", memory: 64000, zoom: 24 },
    { id: "3", name: "Sony", memory: 16000, zoom: 8 }
];

const staticFiles = {
    "/": { file: "index.html", type: "text/html; charset=utf-8" },
    "/index.html": { file: "index.html", type: "text/html; charset=utf-8" },
    "/create.html": { file: "create.html", type: "text/html; charset=utf-8" },
    "/edit.html": { file: "edit.html", type: "text/html; charset=utf-8" },
    "/main.js": { file: "main.js", type: "text/javascript; charset=utf-8" },
    "/create.js": { file: "create.js", type: "text/javascript; charset=utf-8" },
    "/edit.js": { file: "edit.js", type: "text/javascript; charset=utf-8" },
    "/styles.css": { file: "styles.css", type: "text/css; charset=utf-8" },
    "/sahur.jpg": { file: "sahur.jpg", type: "image/jpeg" }
};

const setCorsHeaders = (res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
};

const sendJson = (res, status, data) => {
    const body = JSON.stringify(data);
    setCorsHeaders(res);
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Length": Buffer.byteLength(body)
    });
    res.end(body);
};

const readBody = (req) => new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => { data += chunk; });
    req.on("end", () => resolve(data));
    req.on("error", reject);
});

const parseJson = async (req, res) => {
    const raw = await readBody(req);
    try {
        return JSON.parse(raw || "{}");
    } catch {
        sendJson(res, 400, { error: "Некоректний JSON" });
        return null;
    }
};

const validateCamera = (body) => {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const memory = Number(body.memory);
    const zoom = Number(body.zoom);
    if (!name || isNaN(memory) || memory <= 0 || isNaN(zoom) || zoom <= 0) {
        return null;
    }
    return { name, memory, zoom };
};

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;
    const method = req.method;

    if (method === "OPTIONS") {
        setCorsHeaders(res);
        res.writeHead(204);
        return res.end();
    }

    if (pathname === "/api/cameras") {
        if (method === "GET") {
            const searchQuery = (url.searchParams.get("search") || url.searchParams.get("q") || "").trim().toLowerCase();
            let result = searchQuery
                ? cameras.filter((c) => c.name.toLowerCase().includes(searchQuery))
                : cameras;
            const sort = url.searchParams.get("sort");
            if (sort === "zoom") {
                result = result.slice().sort((a, b) => a.zoom - b.zoom);
            }
            return sendJson(res, 200, result);
        }
        if (method === "POST") {
            const body = await parseJson(req, res);
            if (body === null) return;
            const validated = validateCamera(body);
            if (!validated) return sendJson(res, 400, { error: "Некоректні дані" });
            const created = { id: Date.now().toString(), ...validated };
            cameras.push(created);
            return sendJson(res, 201, created);
        }
        return sendJson(res, 405, { error: "Метод не підтримується" });
    }

    if (pathname.startsWith("/api/cameras/")) {
        const id = decodeURIComponent(pathname.slice("/api/cameras/".length));
        const index = cameras.findIndex((c) => c.id === id);

        if (index === -1) {
            return sendJson(res, 404, { error: "Камеру не знайдено" });
        }

        if (method === "GET") {
            return sendJson(res, 200, cameras[index]);
        }
        if (method === "PUT") {
            const body = await parseJson(req, res);
            if (body === null) return;
            const validated = validateCamera(body);
            if (!validated) return sendJson(res, 400, { error: "Некоректні дані" });
            cameras[index] = { id, ...validated };
            return sendJson(res, 200, cameras[index]);
        }
        if (method === "DELETE") {
            const [deleted] = cameras.splice(index, 1);
            return sendJson(res, 200, deleted);
        }
        return sendJson(res, 405, { error: "Метод не підтримується" });
    }

    if (method === "GET" && staticFiles[pathname]) {
        const filePath = path.join(__dirname, staticFiles[pathname].file);
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                return res.end();
            }
            setCorsHeaders(res);
            res.writeHead(200, {
                "Content-Type": staticFiles[pathname].type,
                "Content-Length": data.length
            });
            res.end(data);
        });
        return;
    }

    sendJson(res, 404, { error: "Не знайдено" });
});

server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
        console.error(`Помилка: порт ${PORT} вже зайнято.`);
    } else {
        console.error(`Помилка: ${err.message}`);
    }
});

server.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});
