// Create Null Controller for Selected Layers
// Adds a null object and parents the selected layers to it so they can
// be moved, scaled, or rotated together.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Null Controller");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    function addField(label, initial) {
        var row = win.add("group");
        var caption = row.add("statictext", undefined, label);
        caption.preferredSize.width = 120;
        var input = row.add("edittext", undefined, initial);
        input.preferredSize.width = 200;
        return input;
    }

    var nameField = addField("Null name:", "Controller");
    var placeAtAverage = win.add("checkbox", undefined, "Place the null at the average layer position");
    placeAtAverage.value = true;
    var make3D = win.add("checkbox", undefined, "Make the null 3D if any selected layer is 3D");
    make3D.value = true;
    var addSlider = win.add("checkbox", undefined, "Add a Slider Control named Intensity");
    addSlider.value = false;

    var note = win.add("statictext", undefined,
        "Locked layers are skipped. Existing parents are replaced.\nThe null is created at the top of the layer stack.",
        {multiline: true});
    note.preferredSize = [360, 40];

    function averagePosition(layers, use3D) {
        var sumX = 0;
        var sumY = 0;
        var sumZ = 0;
        var count = 0;
        var i;
        for (i = 0; i < layers.length; i++) {
            var transform = layers[i].property("ADBE Transform Group");
            var position = transform ? transform.property("ADBE Position") : null;
            if (!position) {
                continue;
            }
            var value = position.value;
            sumX += value[0];
            sumY += value[1];
            sumZ += (value.length > 2) ? value[2] : 0;
            count++;
        }
        if (count === 0) {
            return use3D ? [0, 0, 0] : [0, 0];
        }
        if (use3D) {
            return [sumX / count, sumY / count, sumZ / count];
        }
        return [sumX / count, sumY / count];
    }

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    if (!(thisObj instanceof Panel)) {
        buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Create Null", {name: "ok"});

    apply.onClick = function () {
        var parented = 0;
        var skipped = [];
        var success = false;
        app.beginUndoGroup("Create Null Controller");
        try {
            var comp = app.project ? app.project.activeItem : null;
            if (!(comp instanceof CompItem)) {
                throw new Error("Open a composition and select the layers to control.");
            }

            var nullName = String(nameField.text).replace(/^\s+|\s+$/g, "");
            if (nullName === "") {
                throw new Error("Enter a name for the null.");
            }

            var selected = comp.selectedLayers;
            var layers = [];
            var i;
            var any3D = false;
            for (i = 0; i < selected.length; i++) {
                layers.push(selected[i]);
                if (selected[i] instanceof AVLayer && selected[i].threeDLayer) {
                    any3D = true;
                }
            }
            if (layers.length === 0) {
                throw new Error("Select at least one layer in the timeline.");
            }

            var use3D = make3D.value && any3D;
            var controller = comp.layers.addNull();
            controller.name = nullName;
            if (use3D) {
                controller.threeDLayer = true;
            }

            if (placeAtAverage.value) {
                var target = averagePosition(layers, use3D);
                controller.property("ADBE Transform Group").property("ADBE Position").setValue(target);
            } else {
                var center = use3D ?
                    [comp.width / 2, comp.height / 2, 0] :
                    [comp.width / 2, comp.height / 2];
                controller.property("ADBE Transform Group").property("ADBE Position").setValue(center);
            }

            if (addSlider.value) {
                var effects = controller.property("ADBE Effect Parade");
                var slider = effects.addProperty("ADBE Slider Control");
                slider.name = "Intensity";
            }

            for (i = 0; i < layers.length; i++) {
                var layer = layers[i];
                if (layer.locked) {
                    skipped.push(layer.name + " (locked)");
                    continue;
                }
                if (layer === controller) {
                    continue;
                }
                layer.parent = controller;
                parented++;
            }

            if (parented === 0) {
                throw new Error("No unlocked layers could be parented to the null.");
            }

            for (i = 1; i <= comp.numLayers; i++) {
                comp.layer(i).selected = false;
            }
            controller.selected = true;
            success = true;
        } catch (err) {
            alert("Null Controller: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                "\nIf anything was changed, use Undo to revert.");
        } finally {
            app.endUndoGroup();
        }

        if (success) {
            var message = "Created the null and parented " + parented + " layer(s).";
            if (skipped.length > 0) {
                message += "\nSkipped: " + skipped.join(", ");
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
