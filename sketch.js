let xspeed = 7;
let yspeed = 10;
let x = 0 ;
let y = 0

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220);
}

function draw() {
  
  fill(0, x, 0);
  circle(x, y, 40);
  
  x = x + xspeed;
  y = y + yspeed;
  
  if (x <= 0 || x >= windowWidth){
    xspeed = xspeed * -1;
  }
  if (y <= 0 || y >= windowHeight){
    yspeed = yspeed * -1;
  }


}