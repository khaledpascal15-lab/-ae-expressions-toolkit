// Clock / timer text (mm:ss)
// Apply to: Text > Source Text.
// Counts from the layer In point. Set countdown to true to count down
// from countdownFrom seconds. Optional Slider Controls:
// "Timer Start" (seconds already elapsed or remaining) and
// "Countdown" (1 = count down, 0 = count up).

var countdown = false;
var countdownFrom = 90;  // Seconds, used when countdown is true
var startOffset = 0;     // Seconds added when counting up
var showHours = false;   // true = h:mm:ss, false = mm:ss
var padMinutes = true;

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

function pad2(number) {
    var n = Math.floor(Math.abs(number));
    return (n < 10 ? "0" : "") + n;
}

countdown = getSlider("Countdown", countdown ? 1 : 0) >= 0.5;
startOffset = getSlider("Timer Start", startOffset);

var elapsed = Math.max(0, time - inPoint);
var total;
if (countdown) {
    total = Math.max(0, countdownFrom - startOffset - elapsed);
} else {
    total = Math.max(0, startOffset + elapsed);
}

var hours = Math.floor(total / 3600);
var minutes = Math.floor((total % 3600) / 60);
var seconds = Math.floor(total % 60);

var text;
if (showHours) {
    text = hours + ":" + pad2(minutes) + ":" + pad2(seconds);
} else {
    text = (padMinutes ? pad2(minutes) : String(minutes)) + ":" + pad2(seconds);
}

text;
