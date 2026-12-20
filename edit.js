const id = new URLSearchParams(window.location.search).get("id");

if (!id) {
    window.location.href = "index.html";
}

const loadCamera = async () => {
    const response = await fetch(`/api/cameras/${encodeURIComponent(id)}`);
    if (!response.ok) {
        alert("Не знайдено");
        window.location.href = "index.html";
        return;
    }
    const camera = await response.json();
    document.getElementById("name").value = camera.name;
    document.getElementById("memory").value = camera.memory;
    document.getElementById("zoom").value = camera.zoom;
};

document.getElementById("editForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const memory = Number(document.getElementById("memory").value);
    const zoom = Number(document.getElementById("zoom").value);

    if (!name || isNaN(memory) || memory <= 0 || isNaN(zoom) || zoom <= 0) {
        alert("Некоректні дані");
        return;
    }

    const response = await fetch(`/api/cameras/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, memory, zoom })
    });

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        alert(data.error || "Некоректні дані");
        return;
    }

    window.location.href = "index.html";
});

loadCamera();
