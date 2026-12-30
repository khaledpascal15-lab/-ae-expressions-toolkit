// Audio-amplitude driven scale
// Apply to: Transform > Scale.
// Setup:
// 1. Select the audio layer.
// 2. Choose Animation > Keyframe Assistant > Convert Audio to Keyframes.
// 3. After Effects creates a layer named "Audio Amplitude" with a
//    "Both Channels" Slider. Leave that layer in the composition.
// The current Scale is multiplied by a factor that grows with the slider.
// Optional: add a Slider Control named "Audio Sensitivity" on this layer.

var audioLayerName = "Audio Amplitude";
var sliderName = "Both Channels";
var minFactor = 1;       // Scale multiplier when the audio is silent
var maxFactor = 1.35;    // Scale multiplier at the sensitivity ceiling
var defaultSensitivity = 8; // Slider value that reaches maxFactor
var smoothing = 0.04;    // Seconds of averaging; 0 = no smoothing

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

function audioLevel(sampleTime) {
    var audioLayer = thisComp.layer(audioLayerName);
    return audioLayer.effect(sliderName)("Slider").valueAtTime(sampleTime);
}

var sensitivity = Math.max(0.001, getSlider("Audio Sensitivity", defaultSensitivity));
var level = 0;

try {
    if (smoothing > 0) {
        var dt = thisComp.frameDuration;
        var samples = Math.max(1, Math.round(smoothing / dt));
        var sum = 0;
        for (var s = 0; s < samples; s++) {
            sum += audioLevel(time - s * dt);
        }
        level = sum / samples;
    } else {
        level = audioLevel(time);
    }
} catch (err) {
    // Missing Audio Amplitude layer: keep the original Scale.
    level = 0;
}

var amount = clamp(level / sensitivity, 0, 1);
var factor = minFactor + (maxFactor - minFactor) * amount;

var result = [];
for (var i = 0; i < value.length; i++) {
    result[i] = value[i] * factor;
}

result;
