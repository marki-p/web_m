document.getElementById("createForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const memory = Number(document.getElementById("memory").value);
    const zoom = Number(document.getElementById("zoom").value);

    if (!name || isNaN(memory) || memory <= 0 || isNaN(zoom) || zoom <= 0) {
        alert("Некоректні дані");
        return;
    }

    const response = await fetch("/api/cameras", {
        method: "POST",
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
