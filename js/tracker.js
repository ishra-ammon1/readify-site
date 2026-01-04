const totalInput = document.getElementById("totalPages");
const readInput = document.getElementById("pagesRead");
const speedInput = document.getElementById("speed");
const button = document.getElementById("calculateBtn");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

button.addEventListener("click", () => {
    const total = Number(totalInput.value);
    const read = Number(readInput.value);
    const speed = Number(speedInput.value);

    if (!total || !speed) return;

    const percent = Math.round((read / total) * 100);
    const daysLeft = Math.ceil((total - read) / speed);

    progressText.textContent =
        percent + "% completed. Estimated " + daysLeft + " days remaining.";

    progressBar.style.width = percent + "%";

    const progressData = {
        total,
        read,
        speed
    };

    localStorage.setItem("readingProgress", JSON.stringify(progressData));
});

/* Load saved progress */
const saved = JSON.parse(localStorage.getItem("readingProgress"));

if (saved) {
    totalInput.value = saved.total;
    readInput.value = saved.read;
    speedInput.value = saved.speed;
}