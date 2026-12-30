// Automatic fade in and fade out
// Apply to: Transform > Opacity.
// The fade follows the layer's In and Out points and preserves its opacity.

var fadeIn = 0.4;  // Seconds
var fadeOut = 0.4; // Seconds

var duration = Math.max(0, outPoint - inPoint);
var result = 0;

fadeIn = Math.max(0, fadeIn);
fadeOut = Math.max(0, fadeOut);

// Shorten both fades proportionally when the layer is too short for them.
if (fadeIn + fadeOut > duration && duration > 0) {
    var ratio = duration / (fadeIn + fadeOut);
    fadeIn *= ratio;
    fadeOut *= ratio;
}

if (time >= inPoint && time <= outPoint) {
    var amount = 1;
    if (fadeIn > 0 && time < inPoint + fadeIn) {
        amount = ease(time, inPoint, inPoint + fadeIn, 0, 1);
    }
    if (fadeOut > 0 && time > outPoint - fadeOut) {
        amount = Math.min(amount, ease(time, outPoint - fadeOut, outPoint, 1, 0));
    }
    result = value * amount;
}

result;
