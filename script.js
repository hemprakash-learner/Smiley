const canvas = document.querySelector("#smileyCanvas");
const ctx = canvas.getContext("2d");

// Draw the yellow face
const faceColor = ctx.createRadialGradient(190, 170, 20, 250, 250, 210);
faceColor.addColorStop(0, "#fff59d");
faceColor.addColorStop(1, "#ffbd45");

ctx.beginPath();
ctx.arc(250, 250, 190, 0, Math.PI * 2);
ctx.fillStyle = faceColor;
ctx.fill();
ctx.lineWidth = 8;
ctx.strokeStyle = "#d9912b";
ctx.stroke();

// Draw the eyes
function drawEye(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 18, 0, Math.PI * 2);
  ctx.fillStyle = "#382c32";
  ctx.fill();

  // Small white shine in each eye
  ctx.beginPath();
  ctx.arc(x - 5, y - 6, 5, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
}

drawEye(190, 205);
drawEye(310, 205);

// Draw the nose
ctx.beginPath();
ctx.moveTo(250, 235);
ctx.quadraticCurveTo(228, 270, 250, 281);
ctx.quadraticCurveTo(272, 276, 250, 235);
ctx.fillStyle = "#e99b35";
ctx.fill();

// Draw the smiling mouth
ctx.beginPath();
ctx.arc(250, 285, 95, Math.PI * 0.15, Math.PI * 0.85);
ctx.strokeStyle = "#6b3541";
ctx.lineWidth = 12;
ctx.lineCap = "round";
ctx.stroke();

// Draw rosy cheeks
function drawCheek(x, y) {
  ctx.beginPath();
  ctx.ellipse(x, y, 25, 13, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f28b82";
  ctx.globalAlpha = 0.65;
  ctx.fill();
  ctx.globalAlpha = 1;
}

drawCheek(135, 280);
drawCheek(365, 280);