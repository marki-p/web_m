import http from "http";
import url from "url";

const PORT = process.env.PORT || 5000;

const cameras = [
  {
    id: "1",
    name: "Canon EOS R5",
    category: "Бездзеркальний",
    memory: 64000,
    zoom: 10,
    price: 135000,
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
    sensor: "Micro Four Thirds 20.3 Мп",
    description: "Легендарний інструмент для відеографів із необмеженим часом запису відео у форматі 4K 60p."
  }
];

const setHeaders = (res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
};

const server = http.createServer((req, res) => {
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

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Маршрут не знайдено" }));
});

server.listen(PORT, () => {
  process.stdout.write(`Сервер фотоапаратів запущено на порті ${PORT}\n`);
});
