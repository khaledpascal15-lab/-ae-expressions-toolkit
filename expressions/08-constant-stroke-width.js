// Maintain stroke width when a shape layer is scaled
// Apply to: Shape Layer > Contents > [Group] > Stroke > Stroke Width.
// Set the Stroke Width to the thickness you want to see at 100% scale.
// Accounts for the layer, its parent layers, and containing shape groups.

var minimumFactor = 0.0001; // Prevents division by zero

function averageScale(s) {
    // Geometric mean of the X and Y scales.
    return Math.sqrt(Math.abs(s[0] / 100) * Math.abs(s[1] / 100));
}

var factor = 1;
var layerRef = thisLayer;
var depth = 0;

while (layerRef && depth < 100) {
    factor *= averageScale(layerRef.transform.scale);
    layerRef = layerRef.parent;
    depth++;
}

// Walk up from the stroke's parent group until the layer itself is reached.
for (var level = 2; level <= 64; level++) {
    var container = null;
    try {
        container = thisProperty.propertyGroup(level);
    } catch (err) {
        container = null;
    }
    if (!container) {
        break;
    }

    var containerName = "";
    try {
        containerName = container.matchName;
    } catch (err2) {
        containerName = "";
    }

    if (containerName === "ADBE Vector Group") {
        var groupTransform = container.property("ADBE Vector Transform Group");
        factor *= averageScale(groupTransform.property("ADBE Vector Scale"));
    } else if (containerName === "ADBE Root Vectors Group") {
        break;
    }
}

var result = value;
if (factor > minimumFactor) {
    result = value / factor;
} else {
    result = value;
}

result;
