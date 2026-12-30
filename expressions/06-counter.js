// Animated number counter with thousands separators
// Apply to: Text > Source Text.
// Counts from startNumber to endNumber, beginning at the layer's In point.
// Optional: add a Slider Control named "Counter Value" to this layer to drive
// the number directly with your own keyframes.

var startNumber = 0;
var endNumber = 125000;
var duration = 2;       // Seconds
var delay = 0;          // Seconds
var decimals = 0;       // 0 to 6
var prefix = "";        // Example: "$"
var suffix = "";        // Example: "%"
var thousandsSeparator = ",";
var decimalSeparator = ".";

var p = clamp((time - inPoint - delay) / Math.max(duration, thisComp.frameDuration), 0, 1);
var eased = 1 - Math.pow(1 - p, 3); // Ease out cubic
var current = startNumber + (endNumber - startNumber) * eased;

try {
    current = effect("Counter Value")(1);
} catch (err) {
    // No slider: use the automatic count.
}

decimals = Math.round(clamp(decimals, 0, 6));
var absolute = Math.abs(current).toFixed(decimals);
var parts = absolute.split(".");
var digits = parts[0];
var grouped = "";

for (var i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) {
        grouped += thousandsSeparator;
    }
    grouped += digits.charAt(i);
}

var sign = (current < 0 && parseFloat(absolute) !== 0) ? "-" : "";
var formatted = sign + grouped;
if (decimals > 0) {
    formatted += decimalSeparator + parts[1];
}

prefix + formatted + suffix;
