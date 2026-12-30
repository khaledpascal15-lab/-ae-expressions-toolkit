// Random flicker and glitch opacity
// Apply to: Transform > Opacity.
// Holds a new random opacity for short steps, with occasional dropouts.
// Optional: add Slider Controls named "Flicker Rate", "Flicker Min",
// and "Glitch Chance" to drive the look without editing the expression.

var defaultRate = 14;       // Changes per second
var defaultMin = 35;        // Lowest opacity during a normal flicker, 0-100
var defaultGlitch = 12;     // Percent chance of a near-black dropout
var dropoutOpacity = 4;     // Opacity used during a dropout, 0-100

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

var rate = Math.max(1, getSlider("Flicker Rate", defaultRate));
var minOpacity = clamp(getSlider("Flicker Min", defaultMin), 0, 100);
var glitchChance = clamp(getSlider("Glitch Chance", defaultGlitch), 0, 100) / 100;

// Hold each random sample so the flicker reads as a stepped glitch
// instead of a smooth fade.
posterizeTime(rate);
seedRandom(index * 19 + 7, true);

var result = value;
if (random() < glitchChance) {
    result = dropoutOpacity;
} else {
    result = random(minOpacity, 100);
}

// Keep the layer's own Opacity as a ceiling so fades still work.
result = Math.min(value, result);
clamp(result, 0, 100);
