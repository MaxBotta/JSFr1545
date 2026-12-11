const PIXEL_SCALE = 1.2;
const gameWidth = 1000 / PIXEL_SCALE;
const gameHeight = 800 / PIXEL_SCALE;

await Canvas(gameWidth, gameHeight);

world.gravity.y = 20;
displayMode(NORMAL, PIXELATED, PIXEL_SCALE);

let player = new Sprite();
player.y = -200;
player.bounciness = 0.2;
player.friction = 10;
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
player.addAni("./assets/Knight/Sprites/ATTACK2.png", 9);
player.addAni("./assets/Knight/Sprites/ATTACK3.png", 11);
player.addAni("./assets/Knight/Sprites/IDLE.png", 14);

// Custom atributes
player.orientation = 1;
player.isAttacking = false;
player.attack = function (enemy) {
  console.log(player.distanceTo(enemy));
  if (player.distanceTo(enemy) < 80) {
    console.log("enemy");
    enemy.vel.x = 8;
    enemy.vel.y = -4;
    //.die();
  }
};

let kobold = new Sprite();
kobold.debug = true;
kobold.rotationLock = true;
kobold.width = 30;
kobold.height = 60;
kobold.anis.offset = [14, -10];
kobold.addAni("./assets/Kobold/Sprites/without_outline/ATTACK1.png", 5);
kobold.addAni("./assets/Kobold/Sprites/without_outline/RUN.png", 8);
kobold.addAni("./assets/Kobold/Sprites/without_outline/IDLE.png", 6);

//Custom properties
kobold.moveAround = async function () {
  await kobold.changeAni("RUN");

  while (true) {
    kobold.scale.x = 1;
    kobold.vel.x = 2;
    await delay(2000);
    kobold.scale.x = -1;
    kobold.vel.x = -2;
    await delay(2000);
  }
};

//kobold.moveAround();

const ground = new Sprite();
ground.y = gameHeight / 2;
ground.x = 0;
ground.width = gameWidth;
ground.physics = STATIC;

// Liste von Plattformen ist am Anfang leer
let platforms = new Group();

let millisMeasured = 0;
let platformSpawnTime = 1000; // 2 Sekunden

// Hier startet das Spiel und wird 60 mal pro Sekunde geupdated (fps)
q5.update = function () {
  background("skyblue");
  text("click to jump!", 0, -50);

  // Spielersteuerung ///////////////

  // Kampfsteuerung
  if (kb.presses("1")) {
    player.playAnis("ATTACK1", "IDLE");
    player.attack(kobold);
  } else if (kb.presses("2")) {
    player.playAnis("ATTACK2", "IDLE");
  } else if (kb.presses("3")) {
    player.playAnis("ATTACK3", "IDLE");
  }

  // Setze ob spieler gerade attackiert oder nicht
  if (
    player.ani.name === "ATTACK1" ||
    player.ani.name === "ATTACK2" ||
    player.ani.name === "ATTACK3"
  ) {
    player.isAttacking = true;
  } else {
    player.isAttacking = false;
  }

  // Spiele Animationn nur, wenn Spieler nicht attackiert
  if (player.isAttacking === false) {
    // Springen
    if (kb.presses("up")) {
      player.vel.y = -8;
    } else if (kb.pressing("left")) {
      // Spielergeschwindigkeit setzen (negativ nach links)
      player.vel.x = -8;
      // Animation ändern
      player.changeAni("RUN");
      // Spielerorientierung setzen
      player.orientation = -1;
    } else if (kb.pressing("right")) {
      player.vel.x = 8;
      player.changeAni("RUN");
      player.orientation = 1;
    }
    // Spieler springt oder steht
    else if (player.vel.y > -1 && player.vel.y < 1) {
      player.changeAni("IDLE");
    } else if (player.vel.y < -1) {
      player.changeAni("JUMPSTART");
    } else if (player.vel.y > 1) {
      player.changeAni("JUMPFALL");
    }
  }

  //////////////////////////////////////

  // Setze Spielerorientierung (Bild wird bei links gespiegelt)
  player.ani.scale.x = player.orientation;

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
