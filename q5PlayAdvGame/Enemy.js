class Enemy extends Sprite {
  constructor() {
    super();
    this.y = -200;
    this.x = 100;
    this.bounciness = 0.2;
    this.friction = 10;
    this.debug = true;
    this.rotationLock = true;
    this.width = 30;
    this.height = 54;
    this.scale = 1;
    this.anis.offset = [16, -16];
    this.scale.x = -1;
    this.addAni("./assets/Kobold/Sprites/without_outline/RUN.png", 8);
    this.addAni("./assets/Kobold/Sprites/without_outline/IDLE.png", 6);
    this.text = "";
  }

  showText(text) {
    this.text = text;
    setTimeout(() => (this.text = ""), 1000);
  }

  damage(value, attacker) {
    this.showText(value);

    const direction = this.x >= attacker.x ? 1 : -1;
    this.vel.x = direction * 6;
    this.vel.y = -5; // upward
  }

  update() {
    if (this.text !== "") {
      text(this.text, this.x, this.y - 40);
    }
  }

  walkAround() {}
}

export { Enemy };
