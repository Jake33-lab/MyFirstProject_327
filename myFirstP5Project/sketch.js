let brushType = "circle";
let sizeSlider;
let brushColor = "black";
let rainbowHue = 0;

function setup() {
  createCanvas(800, 500);
  background(255);

  colorMode(HSB, 360, 100, 100);

  // Shape buttons
  createButton("Circle 🔴").mousePressed(() => brushType = "circle");
  createButton("Square🟥").mousePressed(() => brushType = "square");
  createButton("Triangle🔺").mousePressed(() => brushType = "triangle");

  // Size slider
  sizeSlider = createSlider(10, 100, 40);

  // Color buttons
  createButton("Black⬛️").mousePressed(() => brushColor = "black");
  createButton("Red🟥").mousePressed(() => brushColor = "red");
  createButton("Blue🟦").mousePressed(() => brushColor = "blue");
  createButton("Green🟩").mousePressed(() => brushColor = "Green");

  // Rainbow button
  createButton("Rainbow 🌈").mousePressed(() => brushColor = "rainbow");

  // Clear
  createButton("Clear").mousePressed(() => background(255));
}

function mousePressed() {
  if (mouseX > 0 && mouseX < width &&
      mouseY > 0 && mouseY < height) {
    let s = sizeSlider.value();
    fill(brushColor);
    noStroke();

    if (brushType === "circle") {
      circle(mouseX, mouseY, s);
    }

    if (brushType === "square") {
      rectMode(CENTER);
      rect(mouseX, mouseY, s, s);
    }

    if (brushType === "triangle") {
      triangle(
        mouseX, mouseY - s/2,
        mouseX - s/2, mouseY + s/2,
        mouseX + s/2, mouseY + s/2
      );
    }

  }

}

function mouseDragged() {
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) {
    return;
  }
  let s = sizeSlider.value();

  noStroke();

  if (brushColor === "rainbow") {
    fill(rainbowHue, 100, 100);
    rainbowHue += 5;

    if (rainbowHue > 360) {
      rainbowHue = 0;
    }
  } else {
    fill(brushColor);
  }

  if (brushType === "circle") {
    circle(mouseX, mouseY, s);
  }

  if (brushType === "square") {
    rectMode(CENTER);
    rect(mouseX, mouseY, s, s);
  }

  if (brushType === "triangle") {
    triangle(
      mouseX, mouseY - s/2,
      mouseX - s/2, mouseY + s/2,
      mouseX + s/2, mouseY + s/2
    );
  }
}
