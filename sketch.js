var trex, trex_running, trex_collided;
var ground, invisibleGround, groundImage;

var cloud, cloudsGroup, cloudImage;

var pocoyo
var pocoyo_running
var pocoyo_collided
var arojo
var averde
var PLAY = 1;
var END = 0;
var gameState = PLAY;


var newImage;

function preload(){
  trex_running = loadAnimation("poc.png","poc1.png","poc2.png","poc3.png","poc4.png","poc5.png","poc6.png","poc7.png");
  trex_collided = loadAnimation("4f83633929e64c7631a1249fbb1ed46a.jpg");
  
  groundImage = loadImage("ground2.png");
  
  cloudImage = loadImage("Cloud_1-removebg-preview.png");
  arojo = loadImage("arbol_rojo-removebg-preview.png")
  averde = loadImage("arbol_verde-removebg-preview.png")
 
}

function setup() {
  createCanvas(600, 200);
arbolGroup = createGroup();
  trex = createSprite(50,160,500,900);
  trex.addAnimation("running", trex_running);
  // trex.addAnimation("collided",trex_collided)
  trex.scale = 0.85;
  
  ground = createSprite(200,180,400,20);
  ground.addImage("ground",groundImage);
  ground.x = ground.width /2;
  ground.velocityX = -6;
  
  invisibleGround = createSprite(200,190,400,10);
  invisibleGround.visible = false;
  
  console.log("Hola"+ 5)
  
}

function draw() {
  background("white");
  if (gameState === PLAY){
 if(keyDown("space")&& trex.collide(invisibleGround)) {
    trex.velocityY = -10;
  }
  trex.velocityY = trex.velocityY + 0.8
  
  if (ground.x < 0){
    ground.x = ground.width/2;
  }
  
  }
  if (arbolGroup.isTouching(trex)){
    gameState = END
  }
else if (gameState == END){
  trex.changeImage("collided", trex_collided)
}
  trex.collide(invisibleGround);
  trex.depth=ground.depth
  trex.depth=ground.depth-1
  //aparecer nubes
  spawnClouds();
  spawnObstacles();
  drawSprites();
}

function spawnClouds() {
  //escribir aquí el código para aparecer las nubes
  if (frameCount % 60 === 0) {
    cloud = createSprite(600,100,40,10);
    cloud.addImage(cloudImage)
    cloud.y = Math.round(random(10,60))
    cloud.scale = 0.4;
    cloud.velocityX = -3;
    
    
    //asignar tiempo de vida a una variable
    cloud.lifetime = 300
    
    //ajustar la profundidad
    cloud.depth = trex.depth
    trex.depth = trex.depth + 1;
    }
}

function spawnObstacles() {
  if(frameCount %60 ==0) {
    var arbol=createSprite (600,165,10,40);
    arbol.velocityX=-6
    var rand=Math.round(random(1,2));
    switch(rand){
      case 1:arbol.addImage(arojo);
        break;
        case 2: arbol.addImage(averde);
        break;
        default:break;
    }
    arbol.scale=0.5
    arbol.lifetime = 200;
    arbolGroup.add(arbol)
  }
}
