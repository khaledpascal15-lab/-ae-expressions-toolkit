// Time-remap freeze and hold
// Apply to: Time Remapping. Enable it first with Layer > Time > Enable Time Remapping.
// Optional: add Slider Controls named "Hold Time" and "Hold Duration".
// Hold Time is a composition time in seconds. Hold Duration is how long
// the freeze lasts; 0 holds until the end of the layer.
// Existing Time Remap keyframes are preserved: the expression samples
// the remap curve, then freezes or shifts that sampled time.

var defaultHoldTime = 1;     // Seconds on the composition timeline
var defaultHoldDuration = 0; // 0 = freeze and stay frozen

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

var holdTime = getSlider("Hold Time", defaultHoldTime);
var holdDuration = Math.max(0, getSlider("Hold Duration", defaultHoldDuration));
var result = value;

if (time >= holdTime) {
    if (holdDuration === 0 || time < holdTime + holdDuration) {
        result = valueAtTime(holdTime);
    } else {
        // After a timed hold, continue from the frame that was frozen.
        result = valueAtTime(time - holdDuration);
    }
}

result;
