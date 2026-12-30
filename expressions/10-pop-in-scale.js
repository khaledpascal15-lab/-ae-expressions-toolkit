// Pop-in scale at the start of a layer
// Apply to: Transform > Scale.
// The animation starts at the layer's In point and ends at the layer's
// original Scale. Place the anchor point where the layer should grow from.

var duration = 0.45;   // Seconds
var delay = 0;         // Seconds after the In point
var bounce = 1.70158;  // 0 = no overshoot; higher = more overshoot

var p = (time - inPoint - delay) / Math.max(duration, thisComp.frameDuration);
p = clamp(p, 0, 1);

var q = p - 1;
var c = bounce + 1;
var amount = 1 + c * Math.pow(q, 3) + bounce * Math.pow(q, 2);
if (p === 0) {
    amount = 0;
} else if (p === 1) {
    amount = 1;
}

var result = [];
for (var i = 0; i < value.length; i++) {
    result[i] = value[i] * amount;
}

result;
