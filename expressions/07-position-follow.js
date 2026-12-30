// Delayed position follow / trail
// Apply to: Transform > Position (do not separate dimensions).
// Setup: name the animated layer "Leader". Duplicate it or create follower
// layers below it, and add this expression to each follower.
// Best results: the leader and all followers share the same parent (or none).

var leaderName = "Leader";
var delayFrames = 3;     // Delay added by each follower, in frames
var stackDelays = true;  // true = increase delay for each layer below the leader
var offset = [0, 0, 0];  // Additional [x, y, z] offset in pixels

var leader = thisComp.layer(leaderName);
var result = value;

if (leader.index !== thisLayer.index) {
    var steps = 1;
    if (stackDelays) {
        steps = Math.max(1, Math.abs(thisLayer.index - leader.index));
    }

    var sampleTime = time - steps * delayFrames * thisComp.frameDuration;
    // Hold the leader's value at its In point before the trail begins.
    sampleTime = Math.max(sampleTime, leader.inPoint);
    var followed = leader.transform.position.valueAtTime(sampleTime);

    result = [];
    for (var i = 0; i < value.length; i++) {
        var component = (i < followed.length) ? followed[i] : 0;
        result[i] = component + offset[i];
    }
}

result;
