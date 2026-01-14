const btn = document.getElementById("actionBtn");
const countEl = document.getElementById("count");
 const battery = document.getElementById("battery");

let clicks = 0;

btn.addEventListener("click", () => {
  clicks++;
  countEl.textContent = clicks;

  const fatigue = Math.min(clicks * 5, 80);

  document.documentElement.style.setProperty(
    "--accent",
    `hsl(220, ${100 - fatigue}%, ${50 - fatigue / 3}%)`
  );

  document.documentElement.style.setProperty(
    "--speed",
    `${0.3 + clicks * 0.05}s`
  );

  btn.style.boxShadow = `0 ${20 - clicks}px ${40 - clicks}px rgba(0,0,0,0.15)`;

const energy = Math.max(100 - clicks * 7, 0);
battery.style.width = energy + "%";

battery.style.background =
  energy > 40
    ? "linear-gradient(90deg, #22c55e, #4ade80)"
    : energy > 15
    ? "linear-gradient(90deg, #facc15, #fde047)"
    : "linear-gradient(90deg, #ef4444, #f87171)";
   
  if (energy < 25) {
  document.body.style.filter = "contrast(0.9) saturate(0.9)";
}

if (energy === 0) {
  document.body.innerHTML = `
    <main class="reflection">
      <h1>You kept clicking.</h1>
      <p>
        The system never stopped you.<br>
        It just asked more each time.
      </p>

      <button onclick="location.reload()">Reset</button>
    </main>
  `;
}


});
