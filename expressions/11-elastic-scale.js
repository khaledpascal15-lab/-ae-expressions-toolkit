// Elastic scale
// Apply to: Transform > Scale.
// Starts at the layer In point and scales from zero to the layer's Scale
// with a decaying elastic overshoot. Place the anchor point where the
// layer should grow from.

var duration = 0.85;  // Seconds
var delay = 0;        // Seconds after the In point
var amplitude = 1;    // Peak of the elastic wave; 1 is a standard elastic ease
var period = 0.35;    // Oscillation period as a fraction of the duration

function elasticOut(t) {
    if (t <= 0) {
        return 0;
    }
    if (t >= 1) {
        return 1;
    }

    var p = Math.max(0.05, period);
    var a = Math.max(1, amplitude);
    var s = p / (2 * Math.PI) * Math.asin(1 / a);
    return a * Math.pow(2, -10 * t) * Math.sin((t - s) * (2 * Math.PI) / p) + 1;
}

var progress = (time - inPoint - delay) / Math.max(duration, thisComp.frameDuration);
var amount = elasticOut(progress);

var result = [];
for (var i = 0; i < value.length; i++) {
    result[i] = value[i] * amount;
}

result;
