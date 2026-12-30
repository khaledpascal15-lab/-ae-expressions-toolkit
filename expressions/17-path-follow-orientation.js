// Path-follow orientation
// Apply to: Transform > Rotation of a 2D layer.
// Setup: draw a mask named "Path" on this layer, or on a layer named "Path".
// Optional Slider Control "Path Progress" (0-100) sets the point along the
// mask. Without that slider, progress runs from the In point over
// travelDuration seconds.
// Also paste the Position helper in the comments if the layer should
// travel along the same mask. Set Auto-Orient to Off.

var pathLayerName = "Path";
var maskName = "Path";
var travelDuration = 3;  // Seconds, used when Path Progress is missing
var angleOffset = 0;     // 0 if the artwork points right; 90 if it points up

function getSlider(controlName, fallback) {
    var output = fallback;
    try {
        output = effect(controlName)(1);
    } catch (err) {
        output = fallback;
    }
    return output;
}

function resolvePath() {
    var pathLayer = thisLayer;
    try {
        pathLayer = thisComp.layer(pathLayerName);
    } catch (err) {
        pathLayer = thisLayer;
    }

    var maskPath = null;
    try {
        maskPath = pathLayer.mask(maskName).maskPath;
    } catch (err2) {
        try {
            maskPath = pathLayer.mask(1).maskPath;
        } catch (err3) {
            maskPath = null;
        }
    }
    return {layer: pathLayer, path: maskPath};
}

var progress = getSlider("Path Progress", -1);
if (progress < 0) {
    progress = clamp((time - inPoint) / Math.max(travelDuration, thisComp.frameDuration), 0, 1);
} else {
    progress = clamp(progress / 100, 0, 1);
}

var resolved = resolvePath();
var result = value;

if (resolved.path) {
    var tangent = resolved.path.tangentOnPath(progress, time);
    if (Math.abs(tangent[0]) > 0.0001 || Math.abs(tangent[1]) > 0.0001) {
        result = radiansToDegrees(Math.atan2(tangent[1], tangent[0])) + angleOffset + value;
    }
}

result;

// Position helper (paste onto Transform > Position):
//
// var pathLayer = thisComp.layer("Path");
// var maskPath = pathLayer.mask("Path").maskPath;
// var progress = 0;
// try {
//     progress = clamp(effect("Path Progress")(1) / 100, 0, 1);
// } catch (err) {
//     progress = clamp((time - inPoint) / 3, 0, 1);
// }
// var point = maskPath.pointOnPath(progress, time);
// var world = pathLayer.toComp(point);
// if (thisLayer.hasParent) {
//     world = thisLayer.parent.fromComp(world);
// }
// if (value.length > 2) {
//     [world[0], world[1], value[2]];
// } else {
//     [world[0], world[1]];
// }
