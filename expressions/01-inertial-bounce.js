// Inertial bounce / overshoot
// Apply to: Position, Scale, Rotation, Anchor Point, or a 1D effect property.
// Setup: add at least two keyframes. After the last keyframe, the property
// overshoots its final value and settles back with a decaying oscillation.

var overshoot = 0.15; // Peak overshoot as a fraction of the last movement (0.15 = 15%)
var frequency = 2.5;  // Oscillations per second
var decay = 5;        // Higher values settle faster
var settleTime = 2;   // Seconds after which the motion stops completely

var result = value;
var n = numKeys;

if (n >= 2) {
    var endKey = key(n);
    var previousKey = key(n - 1);
    var elapsed = time - endKey.time;

    if (elapsed > 0 && elapsed < settleTime) {
        // Fade the tail to zero so the result does not jump when it stops.
        var tail = 1 - elapsed / settleTime;
        var wave = Math.sin(elapsed * frequency * 2 * Math.PI) *
                   Math.exp(-decay * elapsed) * tail * overshoot;

        // Using the distance between keys also works when the last key is eased.
        var endValue = endKey.value;
        var startValue = previousKey.value;
        if (typeof endValue === "number") {
            result = endValue + (endValue - startValue) * wave;
        } else {
            result = [];
            for (var i = 0; i < endValue.length; i++) {
                result[i] = endValue[i] + (endValue[i] - startValue[i]) * wave;
            }
        }
    }
}

result;
