const list = document.getElementById("camerasList");
const search = document.getElementById("searchInput");
const total = document.getElementById("totalMemory");
let isSorted = false;
let cameras = [];
let currentController = null;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[ch]));

const loadCameras = async () => {
    if (currentController) {
        currentController.abort();
    }
    currentController = new AbortController();
    const { signal } = currentController;

    const query = search.value.trim();
    const url = query ? `/api/cameras?search=${encodeURIComponent(query)}` : "/api/cameras";

    try {
        const response = await fetch(url, { signal });
        if (!response.ok) {
            const data = await response.json().catch(() => ({}));
            alert(data.error || "Не вдалося завантажити дані");
            return;
        }
        cameras = await response.json();
        render();
    } catch (err) {
        if (err.name === "AbortError") {
            return;
        }
        alert("Не вдалося завантажити дані");
    }
};

const deleteCamera = async (id) => {
    const response = await fetch(`/api/cameras/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        alert(data.error || "Не вдалося видалити фотоапарат");
        return;
    }
    await loadCameras();
};

function render() {
    let items = cameras.slice();
    if (isSorted) items.sort((a, b) => a.zoom - b.zoom);

    list.innerHTML = items.map((c) => `
        <div>
            <h3>${escapeHtml(c.name)}</h3>
            <p>Об'єм пам'яті: ${c.memory} МБ | Кратність зуму: ${c.zoom}x | <a class="btn" href="edit.html?id=${encodeURIComponent(c.id)}">Редагувати</a> | <button class="btn" type="button" data-id="${escapeHtml(c.id)}">Видалити</button></p>
        </div>
    `).join("");

    total.textContent = items.reduce((acc, cur) => acc + Number(cur.memory), 0);
}

list.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-id]");
    if (button) deleteCamera(button.dataset.id);
});

search.addEventListener("input", loadCameras);
document.getElementById("sortBtn").addEventListener("click", () => {
    isSorted = !isSorted;
    render();
});

loadCameras();
