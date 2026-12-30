// Pop-in Scale Keyframes
// Adds an eased scale pop-in to each selected layer, ending at its current scale.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Pop-in Scale");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    function addField(label, initial) {
        var row = win.add("group");
        var caption = row.add("statictext", undefined, label);
        caption.preferredSize.width = 205;
        var input = row.add("edittext", undefined, initial);
        input.preferredSize.width = 85;
        return input;
    }

    var durationField = addField("Duration (frames):", "15");
    var overshootField = addField("Overshoot (% above final):", "12");
    var staggerField = addField("Delay between layers (frames):", "0");
    var startAt = win.add("dropdownlist", undefined, [
        "Start at each layer's In point",
        "Start at the current time"
    ]);
    startAt.selection = 0;

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    if (!(thisObj instanceof Panel)) {
        buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Add Pop-in", {name: "ok"});

    function readNumber(field, label, min, max, whole) {
        var text = String(field.text).replace(/^\s+|\s+$/g, "");
        if (!/^[0-9]+(\.[0-9]+)?$/.test(text)) {
            throw new Error(label + " must be a positive number or zero.");
        }
        var number = parseFloat(text);
        if (number < min || number > max || (whole && Math.floor(number) !== number)) {
            throw new Error(label + " must be " + (whole ? "a whole number " : "") +
                "between " + min + " and " + max + ".");
        }
        return number;
    }

    function scaled(source, factor) {
        var output = [];
        for (var i = 0; i < source.length; i++) {
            output.push(source[i] * factor);
        }
        return output;
    }

    function easeArray(count) {
        var output = [];
        for (var i = 0; i < count; i++) {
            output.push(new KeyframeEase(0, 33.333));
        }
        return output;
    }

    function setEase(property, keyIndex) {
        property.setInterpolationTypeAtKey(
            keyIndex,
            KeyframeInterpolationType.BEZIER,
            KeyframeInterpolationType.BEZIER
        );
        var dimensions = property.propertyValueType === PropertyValueType.ThreeD ? 3 :
            (property.propertyValueType === PropertyValueType.TwoD ? 2 : 1);
        try {
            property.setTemporalEaseAtKey(keyIndex, easeArray(dimensions), easeArray(dimensions));
        } catch (err) {
            // Some After Effects versions use a different number of Scale
            // dimensions for 2D layers. Try the other supported arrangements.
            var alternatives = [3, 2, 1];
            var done = false;
            for (var i = 0; i < alternatives.length && !done; i++) {
                if (alternatives[i] !== dimensions) {
                    try {
                        property.setTemporalEaseAtKey(
                            keyIndex, easeArray(alternatives[i]), easeArray(alternatives[i])
                        );
                        done = true;
                    } catch (ignored) {
                        // Try the next arrangement.
                    }
                }
            }
            if (!done) {
                throw err;
            }
        }
    }

    apply.onClick = function () {
        var changed = 0;
        var skipped = [];
        var success = false;
        app.beginUndoGroup("Add Pop-in Scale");
        try {
            var comp = app.project ? app.project.activeItem : null;
            if (!(comp instanceof CompItem)) {
                throw new Error("Open a composition and select the layers to animate.");
            }

            var frames = readNumber(durationField, "Duration", 3, 10000, true);
            var overshoot = readNumber(overshootField, "Overshoot", 0, 100, false);
            var stagger = readNumber(staggerField, "Delay between layers", 0, 10000, true);
            var layers = [];
            var i;
            for (i = 0; i < comp.selectedLayers.length; i++) {
                layers.push(comp.selectedLayers[i]);
            }
            if (layers.length === 0) {
                throw new Error("Select at least one layer in the timeline.");
            }
            layers.sort(function (a, b) {
                return a.index - b.index;
            });

            for (i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var transform = layer.property("ADBE Transform Group");
                var scale = transform ? transform.property("ADBE Scale") : null;

                if (layer.locked) {
                    skipped.push(layer.name + " (locked)");
                    continue;
                }
                if (!scale) {
                    skipped.push(layer.name + " (no Scale property)");
                    continue;
                }
                if (scale.numKeys > 0) {
                    skipped.push(layer.name + " (already has Scale keyframes)");
                    continue;
                }
                if (scale.expressionEnabled && scale.expression !== "") {
                    skipped.push(layer.name + " (Scale expression is enabled)");
                    continue;
                }

                var start = startAt.selection.index === 0 ? layer.inPoint : comp.time;
                start += changed * stagger * comp.frameDuration;
                var end = start + frames * comp.frameDuration;
                if (end >= layer.outPoint) {
                    skipped.push(layer.name + " (animation would extend past the layer)");
                    continue;
                }

                var finalScale = scale.value;
                var target = scaled(finalScale, 1);
                var times = [start];
                var values = [scaled(target, 0)];

                if (overshoot > 0) {
                    times.push(start + Math.round(frames * 0.6) * comp.frameDuration);
                    values.push(scaled(target, 1 + overshoot / 100));
                }
                times.push(end);
                values.push(target);

                scale.setValuesAtTimes(times, values);
                for (var k = 1; k <= scale.numKeys; k++) {
                    setEase(scale, k);
                }
                changed++;
            }
            success = true;
        } catch (err) {
            alert("Pop-in Scale: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                "\nIf anything was changed, use Undo to revert.");
        } finally {
            app.endUndoGroup();
        }

        if (success) {
            var message = "Added pop-in animation to " + changed + " layer(s).";
            if (skipped.length > 0) {
                message += "\nSkipped:\n- " + skipped.join("\n- ");
            }
            if (skipped.length > 0 || changed === 0) {
                alert(message);
            }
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
