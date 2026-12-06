# Ex07 Smiley Drawing using HTML5 Canvas
## Date:06/12/2026
## REG NO:26016351

## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
## index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Smiley Face</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="page">
    <h1>Smiley Face</h1>
    <p>A happy face drawn with HTML Canvas and JavaScript</p>

    <canvas id="smileyCanvas" width="500" height="500">
      Your browser does not support HTML Canvas.
    </canvas>
  </main>
</body>
</html>
```
```
## styles.css
* {
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  margin: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  background: linear-gradient(135deg, #fff6d8, #ffd9c8);
  color: #382c32;
  font-family: Arial, sans-serif;
}

.page {
  width: min(100%, 620px);
  text-align: center;
}

h1 {
  margin: 0;
  color: #533d85;
  font-size: clamp(2rem, 6vw, 3rem);
}

p {
  margin: 10px 0 24px;
  color: #715e68;
  font-size: 1.05rem;
}

canvas {
  display: block;
  width: min(100%, 500px);
  height: auto;
  margin: 0 auto;
  border: 8px solid white;
  border-radius: 24px;
  background: white;
  box-shadow: 0 16px 40px #57445a25;
}
```
```
## script.js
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
```


## OUTPUT

![alt text](<Screenshot/Screenshot 2026-12-06 143014.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
