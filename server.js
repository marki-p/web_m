import http from "http";
import url from "url";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const USERS_FILE = path.join(__dirname, "users.json");
const CARTS_FILE = path.join(__dirname, "carts.json");
const AUTH_SECRET = process.env.AUTH_SECRET || "camera-shop-dev-secret-key";
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readUsers = () => {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(USERS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
};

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

const getCartKey = (req) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  const payload = verifyToken(token);
  return payload?.id || "guest";
};

const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

const verifyPassword = (password, storedHash) => {
  const [salt, keyHex] = String(storedHash || "").split(":");
  if (!salt || !keyHex) {
    return false;
  }
  const keyBuffer = Buffer.from(keyHex, "hex");
  const derivedKey = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedKey.length) {
    return false;
  }
  return crypto.timingSafeEqual(keyBuffer, derivedKey);
};

const signToken = (user) => {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    exp: Date.now() + TOKEN_TTL_MS
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
};

const verifyToken = (token) => {
  if (!token || typeof token !== "string") {
    return null;
  }
  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(encoded)
    .digest("base64url");
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8"));
    if (!payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
};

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
    image: "/images/cameras/camera-1.jpg",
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
    image: "/images/cameras/camera-2.jpg",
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
    image: "/images/cameras/camera-3.jpg",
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
    image: "/images/cameras/camera-4.jpg",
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
    image: "/images/cameras/camera-5.jpg",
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
    image: "/images/cameras/camera-6.jpg",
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
    image: "/images/cameras/camera-7.jpg",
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
    image: "/images/cameras/camera-8.jpg",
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
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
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

  if (pathname === "/api/auth/register" && method === "POST") {
    try {
      const { name = "", email = "", password = "" } = await parseJsonBody(req);
      const trimmedName = String(name).trim();
      const normalizedEmail = String(email).trim().toLowerCase();
      const rawPassword = String(password);

      if (trimmedName.length < 2 || trimmedName.length > 30) {
        return sendJson(res, 400, {
          error: "Ім'я повинно містити від 2 до 30 символів"
        });
      }
      if (!EMAIL_REGEX.test(normalizedEmail)) {
        return sendJson(res, 400, {
          error: "Введено некоректний формат електронної пошти"
        });
      }
      if (rawPassword.length < 6) {
        return sendJson(res, 400, {
          error: "Пароль повинен містити щонайменше 6 символів"
        });
      }

      const users = readUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        return sendJson(res, 409, {
          error: "Користувач з такою електронною поштою вже існує"
        });
      }

      const newUser = {
        id: crypto.randomUUID(),
        name: trimmedName,
        email: normalizedEmail,
        passwordHash: hashPassword(rawPassword),
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      writeUsers(users);

      const userPublic = { id: newUser.id, name: newUser.name, email: newUser.email };
      const token = signToken(userPublic);

      return sendJson(res, 201, { token, user: userPublic });
    } catch {
      return sendJson(res, 400, { error: "Некоректний формат запиту" });
    }
  }

  if (pathname === "/api/auth/login" && method === "POST") {
    try {
      const { email = "", password = "" } = await parseJsonBody(req);
      const normalizedEmail = String(email).trim().toLowerCase();
      const rawPassword = String(password);

      if (!EMAIL_REGEX.test(normalizedEmail) || !rawPassword) {
        return sendJson(res, 400, {
          error: "Введіть коректну електронну пошту та пароль"
        });
      }

      const users = readUsers();
      const user = users.find((u) => u.email === normalizedEmail);
      if (!user || !verifyPassword(rawPassword, user.passwordHash)) {
        return sendJson(res, 401, {
          error: "Невірна електронна пошта або пароль"
        });
      }

      const userPublic = { id: user.id, name: user.name, email: user.email };
      const token = signToken(userPublic);

      return sendJson(res, 200, { token, user: userPublic });
    } catch {
      return sendJson(res, 400, { error: "Некоректний формат запиту" });
    }
  }

  if (pathname === "/api/auth/me" && method === "GET") {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const payload = verifyToken(token);
    if (!payload) {
      return sendJson(res, 401, { error: "Неавторизований доступ" });
    }
    const users = readUsers();
    const user = users.find((u) => u.id === payload.id);
    if (!user) {
      return sendJson(res, 401, { error: "Користувача не знайдено" });
    }
    return sendJson(res, 200, {
      user: { id: user.id, name: user.name, email: user.email }
    });
  }

  if (pathname === "/api/auth/logout" && method === "POST") {
    return sendJson(res, 200, { message: "Вихід виконано успішно" });
  }

  if (pathname === "/api/cart" && method === "GET") {
    const cartKey = getCartKey(req);
    const carts = readCarts();
    return sendJson(res, 200, { items: carts[cartKey] || [] });
  }

  if (pathname === "/api/cart/items" && method === "POST") {
    try {
      const item = await parseJsonBody(req);
      if (!item || !item.id) {
        return sendJson(res, 400, { error: "Некоректні дані товару" });
      }
      const cartKey = getCartKey(req);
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
      const cartKey = getCartKey(req);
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
    const cartKey = getCartKey(req);
    const carts = readCarts();
    const items = (Array.isArray(carts[cartKey]) ? carts[cartKey] : []).filter(
      (i) => !matchesCartItem(i, targetId)
    );
    carts[cartKey] = items;
    writeCarts(carts);
    return sendJson(res, 200, { items });
  }

  if (pathname === "/api/cart" && method === "DELETE") {
    const cartKey = getCartKey(req);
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
