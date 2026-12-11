class snowflake {
  constructor(x, y) {
    const MatterLib = typeof Matter !== "undefined" ? Matter : null;
    var options = {
      friction: 0.001,
      restitution: 0.1,
    };
    this.r = 15;
    this.img = loadImage("snowflake1.png");
    this.trajectory = [];
    this.body = null;

    if (MatterLib && typeof world !== "undefined" && world) {
      this.body = MatterLib.Bodies.circle(x, y, this.r, options);
      MatterLib.World.add(world, this.body);
    }
  }

  display() {
    if (this.body && this.body.position) {
      this.trajectory.push([this.body.position.x, this.body.position.y]);
      if (this.trajectory.length > 25) {
        this.trajectory.shift();
      }
    }

    for (var i = 0; i < this.trajectory.length; i++) {
      image(this.img, this.trajectory[i][0], this.trajectory[i][1], 30, 30);
    }
  }
}
