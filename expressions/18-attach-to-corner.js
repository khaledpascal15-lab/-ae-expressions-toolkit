// Parent-free attach to another layer's corner
// Apply to: Transform > Position.
// Follows a corner of a layer named "Card" without parenting, so this
// layer can keep its own scale, rotation, and opacity.
// corner: 0 = top-left, 1 = top-right, 2 = bottom-right, 3 = bottom-left.
// Optional Slider Control "Corner" (0-3) overrides the value below.
// Uses sourceRectAtTime so the attach point follows text and shape bounds.

var targetName = "Card";
var corner = 1;          // Default: top-right
var offset = [0, 0];     // Extra [x, y] pixels in composition space
var includeExtents = false;

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

corner = Math.round(clamp(getSlider("Corner", corner), 0, 3));

var target = thisComp.layer(targetName);
var rect = target.sourceRectAtTime(time, includeExtents);

var local = [rect.left, rect.top];
if (corner === 1) {
    local = [rect.left + rect.width, rect.top];
} else if (corner === 2) {
    local = [rect.left + rect.width, rect.top + rect.height];
} else if (corner === 3) {
    local = [rect.left, rect.top + rect.height];
}

var world = target.toComp(local);
world = [world[0] + offset[0], world[1] + offset[1]];

if (thisLayer.hasParent) {
    world = thisLayer.parent.fromComp(world);
}

var result = [];
result[0] = world[0];
result[1] = world[1];
if (value.length > 2) {
    result[2] = value[2];
}

result;
