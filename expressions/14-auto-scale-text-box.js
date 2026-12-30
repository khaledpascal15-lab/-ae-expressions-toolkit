// Auto-scale a text box background
// Apply to: Transform > Scale of the background layer (solid, shape, or precomp).
// Setup: name the text layer "Title", or change textLayerName below.
// The background grows and shrinks with the text bounds from sourceRectAtTime.
// Also paste the Position helper in the comments onto Position if the
// background is not parented to the text.

var textLayerName = "Title";
var paddingX = 36; // Extra pixels on the left and right
var paddingY = 22; // Extra pixels on the top and bottom
var minWidth = 8;
var minHeight = 8;

var textLayer = thisComp.layer(textLayerName);
var textRect = textLayer.sourceRectAtTime(time, false);
var selfRect = thisLayer.sourceRectAtTime(time, false);

var targetWidth = Math.max(minWidth, textRect.width + paddingX * 2);
var targetHeight = Math.max(minHeight, textRect.height + paddingY * 2);
var selfWidth = Math.max(1, selfRect.width);
var selfHeight = Math.max(1, selfRect.height);

var result = [];
result[0] = value[0] * (targetWidth / selfWidth);
result[1] = value[1] * (targetHeight / selfHeight);
if (value.length > 2) {
    result[2] = value[2];
}

result;

// Position helper (paste onto Transform > Position of the background):
//
// var textLayer = thisComp.layer("Title");
// var r = textLayer.sourceRectAtTime(time, false);
// var center = [r.left + r.width / 2, r.top + r.height / 2];
// var world = textLayer.toComp(center);
// if (thisLayer.hasParent) {
//     world = thisLayer.parent.fromComp(world);
// }
// if (value.length > 2) {
//     [world[0], world[1], value[2]];
// } else {
//     [world[0], world[1]];
// }
