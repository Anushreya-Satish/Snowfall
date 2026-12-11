const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;

var BackgroundImage;
var olaf, olafImg;
var music;
var titleSprite, textImg;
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

  if (music && typeof music.play === "function") {
    music.play();
  }

  olaf = createSprite(740, 500, 20, 20);
  olaf.addImage(olafImg);
  olaf.scale = 0.5;

  titleSprite = createSprite(1300, 650, 10, 10);
  titleSprite.addImage(textImg);
  titleSprite.scale = 1;

  snow = new snowflake(random(0, 1536), random(0, 719));
}

function draw() {
  background(BackgroundImage);
  Engine.update(engine);

  snow.display();

  drawSprites();
}
