// Loop after the last keyframe
// Apply to: any keyframed property with at least two keyframes.
// Choose a mode below, or add a Slider Control named "Loop Mode" to this layer.

// 0 = cycle     : repeat the animation from the beginning
// 1 = pingpong  : play forward, then backward
// 2 = offset    : repeat while accumulating the change (good for continuous motion)
// 3 = continue  : keep moving at the velocity of the last keyframe

var mode = 1;
var keyframeCount = 0; // 0 = use all keyframes; 2 = use only the last two, etc.

try {
    mode = Math.round(effect("Loop Mode")(1));
} catch (err) {
    // Keep the mode set above.
}

var modes = ["cycle", "pingpong", "offset", "continue"];
var result = value;

if (numKeys > 1) {
    if (mode < 0 || mode >= modes.length) {
        mode = 0;
    }
    result = loopOut(modes[mode], Math.max(0, Math.floor(keyframeCount)));
}

result;
