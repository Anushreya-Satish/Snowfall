const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;

var BackgroundImage;
var olafImg;
var music;
var textImg;
var engine, world, snow;

function preload() {
  BackgroundImage = loadImage("snowy.jpg");
  music = loadSound("Some things never change.mp3");
  olafImg = loadImage("snowman.png");
  textImg = loadImage("snowyText.png");
}

function setup() {
  createCanvas(1536, 719);

  engine = Engine.create();
  world = engine.world;

  snow = new snowflake(random(0, 1536), random(0, 719));
}

function mousePressed() {
  if (music && !music.isPlaying()) {
    music.play();
  }
}

function draw() {
  background(BackgroundImage);
  Engine.update(engine);

  imageMode(CENTER);
  image(olafImg, 740, 500, olafImg.width * 0.5, olafImg.height * 0.5);
  image(textImg, 1300, 650);
  imageMode(CORNER);

  snow.display();
}
