// Batch Rename Layers
// Renames selected layers in the active composition, from top to bottom.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    function activeComp() {
        var item = app.project ? app.project.activeItem : null;
        if (!(item instanceof CompItem)) {
            throw new Error("Open a composition and select the layers to rename.");
        }
        return item;
    }

    function parseInteger(text, label, minimum, maximum) {
        var cleaned = String(text).replace(/^\s+|\s+$/g, "");
        if (!/^[-+]?[0-9]+$/.test(cleaned)) {
            throw new Error(label + " must be a whole number.");
        }
        var number = parseInt(cleaned, 10);
        if (number < minimum || number > maximum) {
            throw new Error(label + " must be between " + minimum + " and " + maximum + ".");
        }
        return number;
    }

    function pad(number, digits) {
        var text = String(Math.abs(number));
        while (text.length < digits) {
            text = "0" + text;
        }
        return (number < 0 ? "-" : "") + text;
    }

    function buildName(settings, layerName, counter) {
        var name = settings.prefix;
        if (settings.keepName) {
            name += layerName + settings.separator;
        }
        name += pad(counter, settings.digits);
        return name + settings.suffix;
    }

    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Batch Rename Layers");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    function addField(label, initial) {
        var row = win.add("group");
        var caption = row.add("statictext", undefined, label);
        caption.preferredSize.width = 115;
        var input = row.add("edittext", undefined, initial);
        input.preferredSize.width = 200;
        return input;
    }

    var prefix = addField("Prefix:", "Layer_");
    var suffix = addField("Suffix:", "");
    var start = addField("Start number:", "1");
    var step = addField("Increment:", "1");
    var digits = addField("Minimum digits:", "2");
    var keepName = win.add("checkbox", undefined, "Keep original name before the number");
    var separator = addField("Name separator:", "_");
    var preview = win.add("statictext", undefined, "");
    preview.preferredSize.width = 340;

    function settings() {
        var increment = parseInteger(step.text, "Increment", -10000, 10000);
        if (increment === 0) {
            throw new Error("Increment cannot be zero.");
        }
        return {
            prefix: prefix.text,
            suffix: suffix.text,
            start: parseInteger(start.text, "Start number", -1000000, 1000000),
            step: increment,
            digits: parseInteger(digits.text, "Minimum digits", 1, 8),
            keepName: keepName.value,
            separator: separator.text
        };
    }

    function updatePreview() {
        try {
            var s = settings();
            preview.text = "Preview: " + buildName(s, "Original", s.start) +
                " , " + buildName(s, "Original", s.start + s.step);
        } catch (err) {
            preview.text = err.message;
        }
    }

    var fields = [prefix, suffix, start, step, digits, separator];
    for (var f = 0; f < fields.length; f++) {
        fields[f].onChanging = updatePreview;
    }
    keepName.onClick = updatePreview;

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    var cancel = null;
    if (!(thisObj instanceof Panel)) {
        cancel = buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Rename", {name: "ok"});

    apply.onClick = function () {
        var changed = 0;
        var skipped = 0;
        var success = false;
        app.beginUndoGroup("Batch Rename Layers");
        try {
            var comp = activeComp();
            var s = settings();
            var layers = [];
            var selected = comp.selectedLayers;
            var i;

            for (i = 0; i < selected.length; i++) {
                layers.push(selected[i]);
            }
            if (layers.length === 0) {
                throw new Error("Select at least one layer in the timeline.");
            }

            layers.sort(function (a, b) {
                return a.index - b.index;
            });

            for (i = 0; i < layers.length; i++) {
                if (layers[i].locked) {
                    skipped++;
                    continue;
                }
                layers[i].name = buildName(s, layers[i].name, s.start + changed * s.step);
                changed++;
            }
            success = true;
        } catch (err) {
            alert("Batch Rename Layers: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                (changed > 0 ? "\nSome layers were changed. Use Undo to revert." : ""));
        } finally {
            app.endUndoGroup();
        }

        if (success) {
            if (skipped > 0) {
                alert("Renamed " + changed + " layer(s). Skipped " + skipped + " locked layer(s).");
            }
            if (!(thisObj instanceof Panel)) {
                win.close(1);
            }
        }
    };

    updatePreview();
    if (win instanceof Window) {
        win.center();
        win.show();
    } else {
        win.layout.layout(true);
        win.layout.resize();
    }
})(this);
