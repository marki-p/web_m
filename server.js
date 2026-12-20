import http from "http";
import url from "url";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const CARTS_FILE = path.join(__dirname, "carts.json");

const readCarts = () => {
  try {
    if (!fs.existsSync(CARTS_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(CARTS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const writeCarts = (carts) => {
  fs.writeFileSync(CARTS_FILE, JSON.stringify(carts, null, 2), "utf-8");
};

const buildCartItemId = (item) => `${item.id}_${item.memory}`;

const matchesCartItem = (item, targetId) =>
  item.cartItemId === targetId || item.id === targetId;

const parseJsonBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });

const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode);
  return res.end(JSON.stringify(data));
};

const cameras = [
  {
    id: "1",
    name: "Canon EOS R5",
    category: "Бездзеркальний",
    memory: 64000,
    zoom: 10,
    price: 135000,
    memoryOptions: [
      { memory: 64000, price: 135000 },
      { memory: 128000, price: 141000 },
      { memory: 256000, price: 149000 }
    ],
    sensor: "Full Frame CMOS 45 Мп",
    description: "Професійна бездзеркальна камера з можливістю запису 8K відео та вбудованою матричною стабілізацією."
  },
  {
    id: "2",
    name: "Nikon Z6 II",
    category: "Бездзеркальний",
    memory: 32000,
    zoom: 24,
    price: 78000,
    memoryOptions: [
      { memory: 32000, price: 78000 },
      { memory: 64000, price: 82000 },
      { memory: 128000, price: 88000 }
    ],
    sensor: "Full Frame BSI CMOS 24.5 Мп",
    description: "Універсальний повнокадровий фотоапарат для фото та репортажної зйомки з двома слотами для карт пам'яті."
  },
  {
    id: "3",
    name: "Sony Alpha A7 III",
    category: "Бездзеркальний",
    memory: 16000,
    zoom: 8,
    price: 69000,
    memoryOptions: [
      { memory: 16000, price: 69000 },
      { memory: 32000, price: 72500 },
      { memory: 64000, price: 77000 }
    ],
    sensor: "Full Frame Exmor R CMOS 24.2 Мп",
    description: "Надійна камера з винятковим динамічним діапазоном, швидким автофокусом та тривалим часом роботи."
  },
  {
    id: "4",
    name: "Canon EOS 90D",
    category: "Дзеркальний",
    memory: 32000,
    zoom: 18,
    price: 49000,
    memoryOptions: [
      { memory: 32000, price: 49000 },
      { memory: 64000, price: 52000 },
      { memory: 128000, price: 56500 }
    ],
    sensor: "APS-C CMOS 32.5 Мп",
    description: "Потужна дзеркальна камера високої роздільності для динамічних сцен і зйомки дикої природи."
  },
  {
    id: "5",
    name: "Fujifilm X-T4",
    category: "Бездзеркальний",
    memory: 64000,
    zoom: 12,
    price: 62000,
    memoryOptions: [
      { memory: 64000, price: 62000 },
      { memory: 128000, price: 66000 },
      { memory: 256000, price: 72000 }
    ],
    sensor: "APS-C X-Trans CMOS 4 26.1 Мп",
    description: "Компактна системна камера з фірмовою передачею кольору, поворотним екраном і стабілізацією IBIS."
  },
  {
    id: "6",
    name: "Sony Cyber-shot RX100 VII",
    category: "Компактний",
    memory: 8000,
    zoom: 8,
    price: 42000,
    memoryOptions: [
      { memory: 8000, price: 42000 },
      { memory: 16000, price: 44500 },
      { memory: 32000, price: 48000 }
    ],
    sensor: "1.0-type stacked CMOS 20.1 Мп",
    description: "Кишеньковий преміум-фотоапарат з великим сенсором, об'єктивом ZEISS і серійною зйомкою 20 к/с."
  },
  {
    id: "7",
    name: "Nikon D780",
    category: "Дзеркальний",
    memory: 64000,
    zoom: 14,
    price: 85000,
    memoryOptions: [
      { memory: 64000, price: 85000 },
      { memory: 128000, price: 90000 },
      { memory: 256000, price: 97000 }
    ],
    sensor: "Full Frame BSI CMOS 24.5 Мп",
    description: "Сучасна класична дзеркальна фотокамера з гібридною системою фокусування для Live View."
  },
  {
    id: "8",
    name: "Panasonic Lumix GH5",
    category: "Бездзеркальний",
    memory: 32000,
    zoom: 10,
    price: 54000,
    memoryOptions: [
      { memory: 32000, price: 54000 },
      { memory: 64000, price: 57500 },
      { memory: 128000, price: 62500 }
    ],
    sensor: "Micro Four Thirds 20.3 Мп",
    description: "Легендарний інструмент для відеографів із необмеженим часом запису відео у форматі 4K 60p."
  }
];

const setHeaders = (res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  setHeaders(res);

  if (method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (pathname === "/api/cameras" && method === "GET") {
    const { search = "", category = "all", zoom = "all" } = parsedUrl.query;

    const filtered = cameras.filter((camera) => {
      const q = String(search).trim().toLowerCase();
      const matchesSearch =
        !q ||
        camera.name.toLowerCase().includes(q) ||
        camera.description.toLowerCase().includes(q);

      const matchesCategory =
        category === "all" || camera.category === category;

      const matchesZoom =
        zoom === "all" || camera.zoom >= Number(zoom);

      return matchesSearch && matchesCategory && matchesZoom;
    });

    res.writeHead(200);
    return res.end(JSON.stringify(filtered));
  }

  if (pathname.startsWith("/api/cameras/") && method === "GET") {
    const id = pathname.slice("/api/cameras/".length);
    const camera = cameras.find((c) => c.id === id);

    if (!camera) {
      res.writeHead(404);
      return res.end(JSON.stringify({ error: "Камеру не знайдено" }));
    }

    res.writeHead(200);
    return res.end(JSON.stringify(camera));
  }

  const cartKey = "default";

  if (pathname === "/api/cart" && method === "GET") {
    const carts = readCarts();
    return sendJson(res, 200, { items: carts[cartKey] || [] });
  }

  if (pathname === "/api/cart/items" && method === "POST") {
    try {
      const item = await parseJsonBody(req);
      if (!item || !item.id) {
        return sendJson(res, 400, { error: "Некоректні дані товару" });
      }
      const carts = readCarts();
      const items = Array.isArray(carts[cartKey]) ? [...carts[cartKey]] : [];
      const cartItemId = item.cartItemId || buildCartItemId(item);
      const existing = items.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        existing.quantity += 1;
      } else {
        items.push({ ...item, cartItemId, quantity: 1 });
      }
      carts[cartKey] = items;
      writeCarts(carts);
      return sendJson(res, 200, { items });
    } catch {
      return sendJson(res, 400, { error: "Некоректний формат запиту" });
    }
  }

  if (pathname.startsWith("/api/cart/items/") && method === "PATCH") {
    try {
      const targetId = decodeURIComponent(pathname.slice("/api/cart/items/".length));
      const { action } = await parseJsonBody(req);
      const carts = readCarts();
      let items = Array.isArray(carts[cartKey]) ? [...carts[cartKey]] : [];
      const existing = items.find((i) => matchesCartItem(i, targetId));
      if (existing) {
        if (action === "increase") {
          existing.quantity += 1;
        } else if (action === "decrease") {
          if (existing.quantity > 1) {
            existing.quantity -= 1;
          } else {
            items = items.filter((i) => !matchesCartItem(i, targetId));
          }
        } else {
          return sendJson(res, 400, { error: "Некоректна дія для кошика" });
        }
      }
      carts[cartKey] = items;
      writeCarts(carts);
      return sendJson(res, 200, { items });
    } catch {
      return sendJson(res, 400, { error: "Некоректний формат запиту" });
    }
  }

  if (pathname.startsWith("/api/cart/items/") && method === "DELETE") {
    const targetId = decodeURIComponent(pathname.slice("/api/cart/items/".length));
    const carts = readCarts();
    const items = (Array.isArray(carts[cartKey]) ? carts[cartKey] : []).filter(
      (i) => !matchesCartItem(i, targetId)
    );
    carts[cartKey] = items;
    writeCarts(carts);
    return sendJson(res, 200, { items });
  }

  if (pathname === "/api/cart" && method === "DELETE") {
    const carts = readCarts();
    carts[cartKey] = [];
    writeCarts(carts);
    return sendJson(res, 200, { items: [] });
  }

  if (pathname === "/api/orders" && method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        const orderData = JSON.parse(body);
        res.writeHead(201);
        return res.end(JSON.stringify({ message: "Замовлення прийнято успішно", orderId: Date.now(), order: orderData }));
      } catch {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: "Некоректний формат замовлення" }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Маршрут не знайдено" }));
});

server.listen(PORT, () => {
  process.stdout.write(`Сервер фотоапаратів запущено на порті ${PORT}\n`);
});
