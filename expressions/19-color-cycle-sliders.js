// Color cycle via sliders
// Apply to: a Color property, such as Effect > Fill > Color, a Color Control,
// or Shape Layer > Contents > Fill > Color.
// Optional Slider Controls on this layer:
// "Cycle Speed"  - full hue rotations per second
// "Hue Offset"   - starting hue in degrees, 0-360
// "Saturation"   - 0-100
// "Lightness"    - 0-100
// Without those controls, the defaults below are used.
// Color values in After Effects are [red, green, blue, alpha] in the 0-1 range.

var defaultSpeed = 0.15;
var defaultHue = 0;
var defaultSaturation = 85;
var defaultLightness = 55;

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

var speed = getSlider("Cycle Speed", defaultSpeed);
var hueOffset = getSlider("Hue Offset", defaultHue);
var saturation = clamp(getSlider("Saturation", defaultSaturation), 0, 100) / 100;
var lightness = clamp(getSlider("Lightness", defaultLightness), 0, 100) / 100;

var hue = (time * speed * 360 + hueOffset) / 360;
hue = hue - Math.floor(hue); // Wrap into 0-1 for hslToRgb

var alpha = 1;
if (value && value.length > 3) {
    alpha = value[3];
}

hslToRgb([hue, saturation, lightness, alpha]);
