const id = new URLSearchParams(window.location.search).get("id");
const cameras = JSON.parse(localStorage.getItem("cameras")) || [];
const camera = cameras.find(c => c.id === id);

if (!camera) {
    alert("Не знайдено");
    window.location.href = "index.html";
} else {
    document.getElementById("name").value = camera.name;
    document.getElementById("memory").value = camera.memory;
    document.getElementById("zoom").value = camera.zoom;
}

document.getElementById("editForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const memory = Number(document.getElementById("memory").value);
    const zoom = Number(document.getElementById("zoom").value);

    if (!name || isNaN(memory) || memory <= 0 || isNaN(zoom) || zoom <= 0) {
        alert("Некоректні дані");
        return;
    }

    const updated = cameras.map(c => c.id === id ? { id, name, memory, zoom } : c);
    localStorage.setItem("cameras", JSON.stringify(updated));
    window.location.href = "index.html";
});
