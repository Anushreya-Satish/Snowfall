class snowflake {
  constructor(x, y) {
    var options = {
      friction: 0.001,
      restitution: 0.1,
    };
    this.r = 15;
    this.body = Bodies.circle(x, y, this.r, options);
    this.img = loadImage("snowflake1.png");
    this.trajectory = [];
    World.add(world, this.body);
  }

  display() {
    var pos = this.body.position;
    this.trajectory.push([pos.x, pos.y]);
    if (this.trajectory.length > 25) {
      this.trajectory.shift();
    }

    for (var i = 0; i < this.trajectory.length; i++) {
      image(this.img, this.trajectory[i][0], this.trajectory[i][1], 30, 30);
    }
  }
}
