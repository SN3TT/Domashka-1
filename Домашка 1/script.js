document.getElementById("btn").addEventListener("click", () => {
    const box = document.getElementById("dynamic-text");
    const time = new Date().toLocaleTimeString();

    box.textContent = `Hello, World! Текущее время: ${time}`;
});
