var star = {
	/**
	 * float  The current x position
	 */
	x: 0,

	/**
	 * float  The current y position
	 */
	y: 0,

	/**
	 * float  Alpha
	 */
	alpha: 0.5,

	/**
	 * float  The radius of the circle.
	 */
	radius: 3,

	/**
	 * Velocity for the particle.
	 */
	velocity: {
		x: 0,
		y: 1000
	},

	/**
	 * Draws the particle onto the canvas in context.
	 */
	draw:function(c){
		c.fillStyle = 'rgba('+this.randomRange(250, 255) + ', 66, 255,'+ this.alpha +')';
		c.beginPath();
		c.arc(this.x, this.y, this.randomRange(2, 6), 0, Math.PI * 2, true);
		c.fill();
	},

	/**
	 * Updates the particle.
	 */
	update:function(){
		this.x += this.velocity.x
		this.y += this.velocity.y;
	},

	/**
	 * Randomizes the settings for the particle
	 */
	randomize:function(zone){
		// Get a random point inside the blastzone and set the x/y
		var s = this.getLocation(zone);
		this.x = s.x;
		this.y = s.y;

		this.alpha = this.randomRange(0, 0.48);
		this.radius = this.randomRange(0, 2.5);

		this.velocity = {
			x: this.randomRange(-1.25, 1.25),
			y: this.randomRange(-0.75, 1.25)
		}
	},

	/**
	 * Adds a random drift type motion to the particle.
	 * Taken from the Flint particle system....
	 */
	action:function(){
		this.velocity.x += (Math.random() - 0.5) * 0.1;
	},

	/**
	 * Take a low and high number and gets a random number between them.
	 */
	randomRange:function(low, high){
		return (Math.random() * (high - low)) + low;
	},

	/**
	 * Gets a random starting point for the particle.
	 * Taken from the Flint particle system in AS3
	 */
	getLocation:function(z){
		var p = {};
		p.x = z.x + Math.random() * z.width;
		p.y = z.y + Math.random() * z.height;
		return p;
	}
};
