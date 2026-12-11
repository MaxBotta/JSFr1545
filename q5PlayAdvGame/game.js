const PIXEL_SCALE = 1.2;
const gameWidth = 1000 / PIXEL_SCALE;
const gameHeight = 800 / PIXEL_SCALE;

await Canvas(gameWidth, gameHeight);

const { Enemy } = await import("./Enemy.js");

world.gravity.y = 20;
displayMode(NORMAL, PIXELATED, PIXEL_SCALE);

let player = new Sprite();
player.y = -200;
player.bounciness = 0.2;
player.friction = 4;
player.debug = true;
player.rotationLock = true;
player.width = 20;
player.height = 34;
player.scale = 2;
player.anis.offset = [0, -18];
player.addAni("./assets/Knight/Sprites/JUMPSTART.png", 3);
player.addAni("./assets/Knight/Sprites/JUMPTRANSITION.png", 3);
player.addAni("./assets/Knight/Sprites/JUMPFALL.png", 3);
player.addAni("./assets/Knight/Sprites/RUN.png", 8);
player.addAni("./assets/Knight/Sprites/ATTACK1.png", 8);
player.addAni("./assets/Knight/Sprites/IDLE.png", 14);
player.attack = async (enemies) => {
  await player.playAni("ATTACK1");
  player.changeAni("IDLE");

  for (let enemy of enemies) {
    if (enemy.distTo(player) < 80) {
      enemy.damage(-10, player);
      console.log("damage");
    }
  }
};
player.isInAir = () => {
  if (player.vel.y !== 0) return true;
  return false;
};

let enemy = new Enemy();

// const ground = new Sprite();
// ground.y = gameHeight / 2;
// ground.x = 0;
// ground.width = gameWidth;
// ground.physics = STATIC;

// const ground2 = new Sprite();
// ground2.y = 0;
// ground2.x = 200;
// ground2.width = 300;
// ground2.height = 20;
// ground2.physics = STATIC;

let ground = new Group();
ground.physics = "static";
ground.color = "green";
ground.width = 60;
ground.height = 60;
ground.tile = "g";

// let coins = new Group();
// coins.diameter = 12;
// coins.color = "yellow";
// coins.physics = "static";
// coins.tile = "c";

await loadAll();

let level = new Group();
level.addTiles(
  `
cc                                c
gg                                      g

   gg
       c                         c  g
      ggg   c       c            g
                             g                ccc
         c ggg                                ccc
     c c       c c                            ccc
ggggggggggg   ggggg   gggggggggggg            ggg
`,
  -gameWidth / 2,
  -gameHeight / 2,
  60,
  60,
);

// Liste von Plattformen ist am Anfang leer
let platforms = new Group();

let millisMeasured = 0;
let platformSpawnTime = 1000; // 2 Sekunden

// Spielerorientierung
let playerDirection = 1;

q5.update = function () {
  background("skyblue");
  text("click to jump!", 0, -50);

  camera.x = player.x;
  camera.y = player.y;

  // Spielersteuerung ///////////////

  // Springen
  if (kb.presses("space")) {
    player.attack([enemy]);
  } else if (kb.presses("up")) {
    player.vel.y = -8;
  } else if (kb.pressing("left")) {
    // Spielergeschwindigkeit setzen (negativ nach links)
    if (!player.isInAir()) {
      player.vel.x = Math.max(player.vel.x - 1, -10);
    } else {
      player.vel.x = Math.min(player.vel.x - 0.2, 10);
    }
    // Animation ändern
    if (!player.isInAir()) player.changeAni("RUN");
    // Spielerorientierung setzen
    playerDirection = -1;
  } else if (kb.pressing("right")) {
    if (!player.isInAir()) {
      player.vel.x = Math.min(player.vel.x + 1, 10);
    } else {
      player.vel.x = Math.min(player.vel.x + 0.2, 10);
    }

    if (!player.isInAir()) player.changeAni("RUN");
    playerDirection = 1;
  }
  // Spieler springt oder steht
  else if (!player.isInAir() && player.ani.name !== "ATTACK1") {
    player.changeAni("IDLE");
  } else if (player.vel.y < -1 && player.ani.name !== "ATTACK1") {
    player.changeAni("JUMPSTART");
  } else if (player.vel.y > 1 && player.ani.name !== "ATTACK1") {
    player.changeAni("JUMPFALL");
  }
  //////////////////////////////////////

  // Setze Spielerrichtung
  player.ani.scale.x = playerDirection;

  // if (contro.leftStick.x < 0) ball.vel.x = -4;
  // if (contro.leftStick.x > 0) ball.vel.x = 4;

  // console.log(contro.leftStick.x)

  // Messe die Zeit und wenn 2 Sekunden vorbei sind, erstelle neue Plattform
  if (millis() > millisMeasured + platformSpawnTime) {
    // Setze zuletzt gemessene Zeit auf aktuelle Zeit
    millisMeasured = millis();

    // // Erstelle neue Plattform in der platforms Gruppe
    // const platformWidth = random(60, 400);

    // let newPlatform = new platforms.Sprite();
    // newPlatform.x = gameWidth / 2 + platformWidth / 2;
    // newPlatform.y = random(-gameHeight / 2, gameHeight / 2);
    // newPlatform.width = platformWidth;
    // newPlatform.heigh = 40;
    // newPlatform.physics = KIN;
    // newPlatform.friction = 10;
    // newPlatform.vel.x = random(-6, -20);
  }
};
