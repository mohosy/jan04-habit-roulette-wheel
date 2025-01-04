const habitsInput = document.getElementById("habits");
const spinButton = document.getElementById("spin");
const shuffleButton = document.getElementById("shuffle");
const result = document.getElementById("result");
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

let rotation = 0;

function getHabits() {
  return habitsInput.value
    .split("\n")
    .map((v) => v.trim())
    .filter(Boolean)
    .slice(0, 16);
}

function drawWheel(items) {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = canvas.width * 0.45;
  const step = (Math.PI * 2) / items.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  items.forEach((item, i) => {
    const start = i * step;
    const end = start + step;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = `hsl(${(i * 360) / items.length}, 70%, 60%)`;
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + step / 2);
    ctx.fillStyle = "#192034";
    ctx.font = "16px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(item.slice(0, 18), radius - 16, 6);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
}

function spin() {
  const items = getHabits();
  if (items.length < 2) {
    result.textContent = "Result: add at least 2 habits";
    return;
  }

  drawWheel(items);

  const pick = Math.floor(Math.random() * items.length);
  const slice = 360 / items.length;
  const target = 360 - pick * slice - slice / 2;
  const extra = 5 * 360 + target;
  rotation += extra;
  canvas.style.transform = `rotate(${rotation}deg)`;

  result.textContent = "Result: spinning...";
  setTimeout(() => {
    result.textContent = `Result: ${items[pick]}`;
  }, 2850);
}

shuffleButton.addEventListener("click", () => {
  const items = getHabits();
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  habitsInput.value = items.join("\n");
  drawWheel(getHabits());
});

spinButton.addEventListener("click", spin);
habitsInput.addEventListener("input", () => drawWheel(getHabits().length ? getHabits() : ["Add habits"]));

drawWheel(getHabits());
