// Squash and stretch on bounce
// Apply to: Transform > Scale (do not separate dimensions).
// Uses the layer's Position velocity. Fast motion stretches the layer
// along its travel; a downward-to-upward bounce adds a short squash.
// Best on a 2D layer whose Position is keyframed as a bounce.
// Keep Scale uniform before applying, or the extra deformation is added
// on top of the current Scale.

var maxStretch = 28;     // Extra stretch, in percent, at high speed
var maxSquash = 22;      // Extra squash, in percent, on impact
var speedForMax = 1800;  // Pixels per second that produce maxStretch
var impactSpeed = 250;   // Minimum downward speed that counts as a bounce
var squashTime = 0.12;   // Seconds the impact squash lasts
var recover = 0.18;      // Seconds to ease out of the squash

var pos = transform.position;
var dt = thisComp.frameDuration;
var velocity = pos.velocity;
var speed = length(velocity);
var stretch = clamp(speed / Math.max(speedForMax, 1), 0, 1) * maxStretch;

// After Effects Y increases downward. A bounce is a fast downward hit
// followed by upward motion on the next frames.
var previousVy = pos.velocityAtTime(time - dt)[1];
var currentVy = velocity[1];
var bounced = previousVy > impactSpeed && currentVy < 0;

var squash = 0;
if (bounced) {
    squash = maxSquash;
} else {
    // Look back a short window so the squash eases out after impact.
    var lookBack = Math.max(squashTime + recover, dt);
    var samples = Math.max(1, Math.round(lookBack / dt));
    for (var s = 1; s <= samples; s++) {
        var sampleTime = time - s * dt;
        var vyThen = pos.velocityAtTime(sampleTime)[1];
        var vyBefore = pos.velocityAtTime(sampleTime - dt)[1];
        if (vyBefore > impactSpeed && vyThen < 0) {
            var age = s * dt;
            if (age <= squashTime) {
                squash = maxSquash;
            } else if (age < squashTime + recover) {
                squash = ease(age, squashTime, squashTime + recover, maxSquash, 0);
            }
            break;
        }
    }
}

// Stretch along the direction of travel, then apply impact squash on Y.
var dirX = 0;
var dirY = 1;
if (speed > 0.001) {
    dirX = Math.abs(velocity[0]) / speed;
    dirY = Math.abs(velocity[1]) / speed;
}

var xFactor = 1 + (stretch / 100) * dirX - (stretch / 100) * 0.45 * dirY;
var yFactor = 1 + (stretch / 100) * dirY - (stretch / 100) * 0.45 * dirX;

xFactor += squash / 100;
yFactor -= squash / 100;

xFactor = Math.max(0.05, xFactor);
yFactor = Math.max(0.05, yFactor);

var result = [];
result[0] = value[0] * xFactor;
result[1] = value[1] * yFactor;
if (value.length > 2) {
    result[2] = value[2];
}

result;
