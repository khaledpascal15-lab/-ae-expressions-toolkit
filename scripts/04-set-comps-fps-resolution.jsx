// Set Composition Frame Rate and Resolution
// Changes the frame rate and/or pixel size of compositions in the project.
// Layer positions and sizes are not scaled when the resolution changes.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Set Comp FPS and Resolution");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    function addField(label, initial) {
        var row = win.add("group");
        var caption = row.add("statictext", undefined, label);
        caption.preferredSize.width = 150;
        var input = row.add("edittext", undefined, initial);
        input.preferredSize.width = 90;
        return input;
    }

    var applyFps = win.add("checkbox", undefined, "Change frame rate");
    applyFps.value = true;
    var fpsField = addField("Frame rate:", "25");

    var applySize = win.add("checkbox", undefined, "Change resolution");
    applySize.value = true;
    var widthField = addField("Width (pixels):", "1920");
    var heightField = addField("Height (pixels):", "1080");

    var scope = win.add("dropdownlist", undefined, [
        "All compositions in the project",
        "Compositions selected in the Project panel",
        "The active composition only"
    ]);
    scope.selection = 0;

    var note = win.add("statictext", undefined,
        "Changing resolution does not scale layers.\nCheck nested compositions after resizing.",
        {multiline: true});
    note.preferredSize = [340, 40];

    function readNumber(field, label, min, max, whole) {
        var text = String(field.text).replace(/^\s+|\s+$/g, "");
        if (!/^[0-9]+(\.[0-9]+)?$/.test(text)) {
            throw new Error(label + " must be a positive number.");
        }
        var number = parseFloat(text);
        if (number < min || number > max || (whole && Math.floor(number) !== number)) {
            throw new Error(label + " must be " + (whole ? "a whole number " : "") +
                "between " + min + " and " + max + ".");
        }
        return number;
    }

    function collectCompositions() {
        var comps = [];
        var i;
        if (!app.project) {
            throw new Error("Open an After Effects project first.");
        }

        if (scope.selection.index === 2) {
            if (!(app.project.activeItem instanceof CompItem)) {
                throw new Error("Open a composition first.");
            }
            comps.push(app.project.activeItem);
        } else if (scope.selection.index === 1) {
            var selection = app.project.selection;
            for (i = 0; i < selection.length; i++) {
                if (selection[i] instanceof CompItem) {
                    comps.push(selection[i]);
                }
            }
            if (comps.length === 0) {
                throw new Error("Select one or more compositions in the Project panel.");
            }
        } else {
            for (i = 1; i <= app.project.numItems; i++) {
                if (app.project.item(i) instanceof CompItem) {
                    comps.push(app.project.item(i));
                }
            }
            if (comps.length === 0) {
                throw new Error("This project has no compositions.");
            }
        }
        return comps;
    }

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    if (!(thisObj instanceof Panel)) {
        buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Apply", {name: "ok"});

    apply.onClick = function () {
        var changed = 0;
        var success = false;
        app.beginUndoGroup("Set Comp FPS and Resolution");
        try {
            if (!applyFps.value && !applySize.value) {
                throw new Error("Choose frame rate, resolution, or both.");
            }

            var fps = applyFps.value ? readNumber(fpsField, "Frame rate", 1, 999, false) : 0;
            var width = applySize.value ? readNumber(widthField, "Width", 4, 30000, true) : 0;
            var height = applySize.value ? readNumber(heightField, "Height", 4, 30000, true) : 0;
            var comps = collectCompositions();
            var i;

            for (i = 0; i < comps.length; i++) {
                var comp = comps[i];
                if (applyFps.value) {
                    comp.frameRate = fps;
                }
                if (applySize.value) {
                    comp.width = width;
                    comp.height = height;
                }
                changed++;
            }
            success = true;
        } catch (err) {
            alert("Set Comp FPS and Resolution: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                (changed > 0 ? "\nSome compositions were changed. Use Undo to revert." : ""));
        } finally {
            app.endUndoGroup();
        }

        if (success) {
            alert("Updated " + changed + " composition(s).");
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
