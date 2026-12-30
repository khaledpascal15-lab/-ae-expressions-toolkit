// Sequence Selected Layers with Offset
// Places selected layers one after another on the timeline, with an
// optional gap or overlap between them.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Sequence Layers");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    function addField(label, initial) {
        var row = win.add("group");
        var caption = row.add("statictext", undefined, label);
        caption.preferredSize.width = 175;
        var input = row.add("edittext", undefined, initial);
        input.preferredSize.width = 80;
        return input;
    }

    var offsetField = addField("Offset (frames):", "0");
    var startAt = win.add("dropdownlist", undefined, [
        "Start at the current time",
        "Start at the earliest selected In point",
        "Start at composition time zero"
    ]);
    startAt.selection = 0;

    var order = win.add("dropdownlist", undefined, [
        "Timeline order (top to bottom)",
        "Timeline order (bottom to top)"
    ]);
    order.selection = 0;

    var note = win.add("statictext", undefined,
        "Positive offset leaves a gap. Negative offset overlaps layers.\nLocked layers are skipped.",
        {multiline: true});
    note.preferredSize = [340, 40];

    function readInteger(field, label, min, max) {
        var text = String(field.text).replace(/^\s+|\s+$/g, "");
        if (!/^[-+]?[0-9]+$/.test(text)) {
            throw new Error(label + " must be a whole number.");
        }
        var number = parseInt(text, 10);
        if (number < min || number > max) {
            throw new Error(label + " must be between " + min + " and " + max + ".");
        }
        return number;
    }

    function moveLayerToInPoint(layer, newInPoint) {
        // startTime is the time of the layer's first frame before trimming.
        // Shifting startTime by the same delta moves In and Out together.
        var delta = newInPoint - layer.inPoint;
        layer.startTime = layer.startTime + delta;
    }

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    if (!(thisObj instanceof Panel)) {
        buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Sequence", {name: "ok"});

    apply.onClick = function () {
        var moved = 0;
        var skipped = 0;
        var success = false;
        app.beginUndoGroup("Sequence Selected Layers");
        try {
            var comp = app.project ? app.project.activeItem : null;
            if (!(comp instanceof CompItem)) {
                throw new Error("Open a composition and select the layers to sequence.");
            }

            var offsetFrames = readInteger(offsetField, "Offset", -10000, 10000);
            var selected = comp.selectedLayers;
            var layers = [];
            var i;
            for (i = 0; i < selected.length; i++) {
                layers.push(selected[i]);
            }
            if (layers.length < 2) {
                throw new Error("Select at least two layers in the timeline.");
            }

            layers.sort(function (a, b) {
                return a.index - b.index;
            });
            if (order.selection.index === 1) {
                layers.reverse();
            }

            var cursor = 0;
            if (startAt.selection.index === 0) {
                cursor = comp.time;
            } else if (startAt.selection.index === 2) {
                cursor = 0;
            } else {
                cursor = layers[0].inPoint;
                for (i = 1; i < layers.length; i++) {
                    if (layers[i].inPoint < cursor) {
                        cursor = layers[i].inPoint;
                    }
                }
            }

            var offset = offsetFrames * comp.frameDuration;
            for (i = 0; i < layers.length; i++) {
                var layer = layers[i];
                if (layer.locked) {
                    skipped++;
                    continue;
                }

                var duration = layer.outPoint - layer.inPoint;
                if (duration < 0) {
                    duration = 0;
                }
                moveLayerToInPoint(layer, cursor);
                cursor = layer.outPoint + offset;
                moved++;
            }

            if (moved === 0) {
                throw new Error("Every selected layer is locked.");
            }
            success = true;
        } catch (err) {
            alert("Sequence Layers: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                (moved > 0 ? "\nSome layers were moved. Use Undo to revert." : ""));
        } finally {
            app.endUndoGroup();
        }

        if (success) {
            var message = "Sequenced " + moved + " layer(s).";
            if (skipped > 0) {
                message += " Skipped " + skipped + " locked layer(s).";
            }
            alert(message);
            if (!(thisObj instanceof Panel)) {
                win.close(1);
            }
        }
    };

    if (win instanceof Window) {
        win.center();
        win.show();
    } else {
        win.layout.layout(true);
        win.layout.resize();
    }
})(this);
