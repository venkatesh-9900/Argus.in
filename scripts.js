// Duplicate each scroll-row for infinite seamless animation
document.querySelectorAll('.scroll-row').forEach(row => {
  const clone = row.cloneNode(true);
  row.parentElement.appendChild(clone);
});
// === AI Section Video Autoplay Fix ===
document.addEventListener("DOMContentLoaded", () => {
  const aiVid = document.querySelector(".ai-video video");

  if (aiVid) {
    aiVid.muted = true; // required for autoplay
    const playPromise = aiVid.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => console.log("✅ AI video autoplayed successfully"))
        .catch(() => {
          console.warn("⚠️ Autoplay blocked, retrying muted...");
          aiVid.muted = true;
          aiVid.play();
        });
    }
  }
});

