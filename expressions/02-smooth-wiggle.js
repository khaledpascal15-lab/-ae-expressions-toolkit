// Smooth wiggle with optional slider controls
// Apply to: Position, Scale, Rotation, Anchor Point, Opacity, or a 1D slider.
// Optional setup: Effect > Expression Controls > Slider Control on this layer.
// Rename the controls to "Wiggle Amplitude" and "Wiggle Frequency".
// Without those controls, the default values below are used.

var defaultAmplitude = 12; // Maximum deviation, in the property's own units
var defaultFrequency = 0.6; // Changes per second; lower is slower
var varyByLayer = true;     // Give each layer a slightly different motion

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

var amplitude = Math.max(0, getSlider("Wiggle Amplitude", defaultAmplitude));
var frequency = Math.max(0, getSlider("Wiggle Frequency", defaultFrequency));
var result = value;

if (amplitude > 0 && frequency > 0) {
    var sampleTime = time + (varyByLayer ? index * 7.31 : 0);
    // One octave gives the smoothest motion.
    var noisy = wiggle(frequency, amplitude, 1, 0.5, sampleTime);
    var reference = valueAtTime(sampleTime);

    // Remove the underlying animation at the sampled time, then apply only
    // the noise to the current value.
    if (typeof value === "number") {
        result = value + (noisy - reference);
    } else {
        result = [];
        for (var i = 0; i < value.length; i++) {
            result[i] = value[i] + (noisy[i] - reference[i]);
        }
    }
}

result;
