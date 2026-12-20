document.getElementById("createForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const memory = Number(document.getElementById("memory").value);
    const zoom = Number(document.getElementById("zoom").value);

    if (!name || isNaN(memory) || memory <= 0 || isNaN(zoom) || zoom <= 0) {
        alert("Некоректні дані");
        return;
    }

    const cameras = JSON.parse(localStorage.getItem("cameras")) || [];
    cameras.push({ id: Date.now().toString(), name, memory, zoom });
    localStorage.setItem("cameras", JSON.stringify(cameras));
    window.location.href = "index.html";
});
