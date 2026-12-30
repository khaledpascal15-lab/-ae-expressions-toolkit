// Typewriter text reveal
// Apply to: Text > Source Text.
// Write your full text in the layer. The reveal starts at the layer's In point.

var charactersPerSecond = 18;
var delay = 0;          // Seconds to wait after the In point
var showCursor = true;
var cursor = "|";
var hideCursorAfter = 0.6; // Seconds to keep blinking after the text is complete

var fullText = value.toString();
var elapsed = time - inPoint - delay;
var count = 0;

if (elapsed > 0) {
    count = Math.floor(elapsed * Math.max(0.1, charactersPerSecond));
}
count = Math.min(count, fullText.length);

// Do not split a surrogate pair (for example, some emoji) in half.
if (count > 0 && count < fullText.length) {
    var code = fullText.charCodeAt(count - 1);
    if (code >= 0xD800 && code <= 0xDBFF) {
        count--;
    }
}

var result = fullText.substring(0, count);
var typingDuration = fullText.length / Math.max(0.1, charactersPerSecond);

if (showCursor && elapsed >= 0 && elapsed < typingDuration + hideCursorAfter) {
    if (count < fullText.length || Math.floor(elapsed * 2) % 2 === 0) {
        result += cursor;
    }
}

result;
