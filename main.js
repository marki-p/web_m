const defaultCameras = [
    { id: "1", name: "Canon", memory: 32000, zoom: 10 },
    { id: "2", name: "Nikon", memory: 64000, zoom: 24 },
    { id: "3", name: "Sony", memory: 16000, zoom: 8 }
];

const getCameras = () => JSON.parse(localStorage.getItem("cameras")) || (localStorage.setItem("cameras", JSON.stringify(defaultCameras)), defaultCameras);

const list = document.getElementById("camerasList");
const search = document.getElementById("searchInput");
const total = document.getElementById("totalMemory");
let isSorted = false;

function render() {
    let items = getCameras();
    const query = search.value.trim().toLowerCase();
    if (query) items = items.filter(c => c.name.toLowerCase().includes(query));
    if (isSorted) items = items.slice().sort((a, b) => a.zoom - b.zoom);

    list.innerHTML = items.map(c => `
        <div>
            <h3>${c.name}</h3>
            <p>Пам'ять: ${c.memory} МБ | Зум: ${c.zoom}x | <a class="btn" href="edit.html?id=${c.id}">Редагувати</a></p>
        </div>
    `).join("");

    total.textContent = items.reduce((acc, cur) => acc + Number(cur.memory), 0);
}

search.addEventListener("input", render);
document.getElementById("sortBtn").addEventListener("click", () => {
    isSorted = !isSorted;
    render();
});

render();
