// Auto-orient toward a target (2D)
// Apply to: Transform > Rotation of a 2D layer.
// Setup: create a null or another layer named "Target".
// Set Layer > Transform > Auto-Orient to Off on this layer.
// The layer's existing Rotation value is added as an adjustable offset.
// Rotation pivots around the layer's anchor point.

var targetName = "Target";
var angleOffset = 0; // 0 if the artwork points right; use 90 if it points up

var targetLayer = thisComp.layer(targetName);
var selfAnchor = thisLayer.transform.anchorPoint;
var targetAnchor = targetLayer.transform.anchorPoint;

var origin = thisLayer.toComp([selfAnchor[0], selfAnchor[1]]);
var destination = targetLayer.toComp([targetAnchor[0], targetAnchor[1]]);

// Convert to the parent layer's coordinates when this layer is parented.
if (thisLayer.hasParent) {
    origin = thisLayer.parent.fromComp(origin);
    destination = thisLayer.parent.fromComp(destination);
}

var dx = destination[0] - origin[0];
var dy = destination[1] - origin[1];
var result = value;

if (Math.abs(dx) > 0.0001 || Math.abs(dy) > 0.0001) {
    // After Effects uses a downward Y axis and clockwise positive rotation.
    result = radiansToDegrees(Math.atan2(dy, dx)) + angleOffset + value;
}

result;
