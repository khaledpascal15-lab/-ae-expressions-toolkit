// Trim Compositions or Precompose Layers
// Two operations:
// 1. Trim compositions selected in the Project panel to their own work areas.
//    You can trim either the active composition or those selected in the Project panel.
// 2. Precompose each selected layer separately, preserving its name.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("dialog", "Trim Comps or Precompose Layers");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    var trimMode = win.add("radiobutton", undefined, "Trim compositions to their work areas");
    var precompMode = win.add("radiobutton", undefined, "Precompose each selected layer separately");
    var help = win.add("statictext", undefined,
        "Select compositions in the Project panel,\nor select layers in an open composition.",
        {multiline: true});
    help.preferredSize = [380, 44];
    var useProjectSelection = win.add("checkbox", undefined, "Trim only compositions selected in the Project panel");
    var moveAttributes = win.add("checkbox", undefined, "Move all attributes into each precomposition");
    moveAttributes.value = true;

    if (app.project && !(app.project.activeItem instanceof CompItem)) {
        useProjectSelection.value = true;
    }

    function updateControls() {
        moveAttributes.enabled = precompMode.value;
        useProjectSelection.enabled = trimMode.value;
    }
    trimMode.onClick = updateControls;
    precompMode.onClick = updateControls;

    if (app.project && app.project.activeItem instanceof CompItem &&
        app.project.activeItem.selectedLayers.length > 0) {
        precompMode.value = true;
    } else {
        trimMode.value = true;
    }
    updateControls();

    function findCommand() {
        return app.findMenuCommandId("Trim Comp to Work Area") || 0;
    }

    function trimCompositions() {
        var comps = [];
        var active = app.project ? app.project.activeItem : null;
        var i;
        if (!useProjectSelection.value) {
            if (active instanceof CompItem) {
                comps.push(active);
            }
        } else if (app.project) {
            var selection = app.project.selection;
            for (i = 0; i < selection.length; i++) {
                if (selection[i] instanceof CompItem) {
                    comps.push(selection[i]);
                }
            }
        }
        if (comps.length === 0) {
            throw new Error("Open a composition, or select compositions in the Project panel.");
        }

        var commandId = findCommand();
        if (!commandId) {
            throw new Error("After Effects could not find the 'Trim Comp to Work Area' command. " +
                "The trimming operation uses the English menu command name. " +
                "Switch After Effects to English to use this operation.");
        }

        var trimmed = 0;
        var unchanged = 0;
        try {
            for (i = 0; i < comps.length; i++) {
                var comp = comps[i];
                var expected = comp.workAreaDuration;
                var tolerance = comp.frameDuration / 2;
                if (Math.abs(comp.workAreaStart) < 0.00001 &&
                    Math.abs(expected - comp.duration) < tolerance) {
                    unchanged++;
                    continue;
                }

                comp.openInViewer();
                if (!(app.project.activeItem instanceof CompItem) || app.project.activeItem.id !== comp.id) {
                    throw new Error("Could not activate composition: " + comp.name);
                }
                app.executeCommand(commandId);
                if (Math.abs(comp.duration - expected) > tolerance) {
                    throw new Error("After Effects did not trim composition: " + comp.name);
                }
                trimmed++;
            }
        } finally {
            if (active instanceof CompItem) {
                active.openInViewer();
            }
        }
        return "Trimmed " + trimmed + " composition(s). " +
            unchanged + " composition(s) already used the full duration.";
    }

    function uniqueItemName(baseName) {
        var candidate = baseName;
        var counter = 2;
        var exists = true;
        while (exists) {
            exists = false;
            for (var i = 1; i <= app.project.numItems; i++) {
                var item = app.project.item(i);
                if (item instanceof CompItem && item.name === candidate) {
                    exists = true;
                    break;
                }
            }
            if (exists) {
                candidate = baseName + " " + counter;
                counter++;
            }
        }
        return candidate;
    }

    function precomposeLayers(moveAll) {
        var comp = app.project ? app.project.activeItem : null;
        if (!(comp instanceof CompItem)) {
            throw new Error("Open a composition and select the layers to precompose.");
        }

        var selected = comp.selectedLayers;
        var entries = [];
        var skipped = [];
        var created = [];
        var i, j;

        for (i = 0; i < selected.length; i++) {
            var layer = selected[i];
            // Cameras and lights cannot be moved into a precomp together with
            // the same results; require a visual layer.
            if (layer.locked) {
                skipped.push(layer.name + " (locked)");
            } else if (!(layer instanceof AVLayer)) {
                skipped.push(layer.name + " (camera or light)");
            } else {
                entries.push({index: layer.index, name: layer.name});
            }
        }
        if (entries.length === 0) {
            throw new Error("Select at least one unlocked visual layer." +
                (skipped.length ? "\nSkipped: " + skipped.join(", ") : ""));
        }

        entries.sort(function (a, b) {
            return a.index - b.index;
        });

        for (i = 0; i < entries.length; i++) {
            var entry = entries[i];
            var current = comp.layer(entry.index);
            if (current.name !== entry.name) {
                throw new Error("The layer order changed unexpectedly. Use Undo to revert.");
            }

            // Give the project item a unique name if another composition
            // already uses this name. The timeline layer keeps the exact name.
            var compName = uniqueItemName(entry.name);
            var precomp = comp.layers.precompose([entry.index], compName, moveAll);
            var replacement = null;
            for (j = 1; j <= comp.numLayers; j++) {
                var candidate = comp.layer(j);
                if (candidate instanceof AVLayer && candidate.source &&
                    candidate.source.id === precomp.id) {
                    replacement = candidate;
                    break;
                }
            }
            if (!replacement) {
                throw new Error("Could not find the new precomposition layer.");
            }
            replacement.name = entry.name;
            created.push(replacement);
        }

        for (i = 1; i <= comp.numLayers; i++) {
            comp.layer(i).selected = false;
        }
        for (i = 0; i < created.length; i++) {
            created[i].selected = true;
        }

        var message = "Created " + created.length + " precomposition(s).";
        if (skipped.length > 0) {
            message += "\nSkipped: " + skipped.join(", ");
        }
        return message;
    }

    var buttons = win.add("group");
    buttons.alignment = ["right", "top"];
    if (!(thisObj instanceof Panel)) {
        buttons.add("button", undefined, "Cancel", {name: "cancel"});
    }
    var apply = buttons.add("button", undefined, "Apply", {name: "ok"});

    apply.onClick = function () {
        var message = "";
        var success = false;
        var isTrim = trimMode.value;
        app.beginUndoGroup(isTrim ? "Trim Compositions to Work Areas" : "Precompose Layers Individually");
        try {
            if (!app.project) {
                throw new Error("Open an After Effects project first.");
            }
            message = isTrim ? trimCompositions() : precomposeLayers(moveAttributes.value);
            success = true;
        } catch (err) {
            alert("Trim Comps or Precompose Layers: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                "\nIf anything was changed, use Undo to revert.");
        } finally {
            app.endUndoGroup();
        }
        if (success) {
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
