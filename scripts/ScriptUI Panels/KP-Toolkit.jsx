// KP Toolkit
// Dockable ScriptUI panel that applies any expression from this library
// to the selected property in the active composition.
// Install: copy this file to Scripts/ScriptUI Panels and restart After Effects.
// Adobe After Effects ExtendScript (ES3). Author: Khaled Pascal. License: MIT.

(function (thisObj) {
    var SETTINGS_SECTION = "KP Expressions Toolkit";
    var SETTINGS_KEY = "expressionsFolder";

    var catalog = [
        {file: "01-inertial-bounce.js", title: "01  Inertial bounce", property: "Position, Scale, Rotation"},
        {file: "02-smooth-wiggle.js", title: "02  Smooth wiggle", property: "Numeric properties"},
        {file: "03-loop-out-variants.js", title: "03  Loop out variants", property: "Keyframed properties"},
        {file: "04-auto-fade.js", title: "04  Auto fade", property: "Opacity"},
        {file: "05-typewriter.js", title: "05  Typewriter", property: "Source Text"},
        {file: "06-counter.js", title: "06  Counter", property: "Source Text"},
        {file: "07-position-follow.js", title: "07  Position follow", property: "Position"},
        {file: "08-constant-stroke-width.js", title: "08  Constant stroke width", property: "Stroke Width"},
        {file: "09-look-at-target.js", title: "09  Look at target", property: "Rotation"},
        {file: "10-pop-in-scale.js", title: "10  Pop-in scale", property: "Scale"},
        {file: "11-elastic-scale.js", title: "11  Elastic scale", property: "Scale"},
        {file: "12-squash-stretch-bounce.js", title: "12  Squash and stretch", property: "Scale"},
        {file: "13-random-flicker-opacity.js", title: "13  Flicker / glitch opacity", property: "Opacity"},
        {file: "14-auto-scale-text-box.js", title: "14  Auto-scale text box", property: "Scale"},
        {file: "15-time-remap-freeze-hold.js", title: "15  Time-remap freeze / hold", property: "Time Remap"},
        {file: "16-clock-timer.js", title: "16  Clock / timer", property: "Source Text"},
        {file: "17-path-follow-orientation.js", title: "17  Path-follow orientation", property: "Rotation"},
        {file: "18-attach-to-corner.js", title: "18  Attach to corner", property: "Position"},
        {file: "19-color-cycle-sliders.js", title: "19  Color cycle", property: "Color"},
        {file: "20-audio-amplitude-scale.js", title: "20  Audio amplitude scale", property: "Scale"}
    ];

    var win = (thisObj instanceof Panel) ?
        thisObj : new Window("palette", "KP Toolkit", undefined, {resizeable: true});
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];
    win.spacing = 8;
    win.margins = 12;

    var heading = win.add("statictext", undefined, "Apply a library expression");
    var list = win.add("dropdownlist", undefined, []);
    list.preferredSize = [280, 24];

    var propertyHint = win.add("statictext", undefined, "");
    propertyHint.preferredSize = [280, 18];

    var folderLabel = win.add("statictext", undefined, "Expressions folder:");
    var folderRow = win.add("group");
    folderRow.alignChildren = ["fill", "center"];
    var folderField = folderRow.add("edittext", undefined, "");
    folderField.preferredSize = [210, 22];
    var browse = folderRow.add("button", undefined, "Browse");

    var preview = win.add("edittext", undefined, "", {multiline: true, scrolling: true, readonly: true});
    preview.preferredSize = [280, 180];

    var buttons = win.add("group");
    buttons.alignment = ["fill", "top"];
    var refresh = buttons.add("button", undefined, "Reload");
    var apply = buttons.add("button", undefined, "Apply to selected property");

    var status = win.add("statictext", undefined, "Select a property in the timeline, then click Apply.");
    status.preferredSize = [280, 32];

    function trim(text) {
        return String(text).replace(/^\s+|\s+$/g, "");
    }

    function folderExists(path) {
        if (!path) {
            return false;
        }
        var folder = new Folder(path);
        return folder.exists;
    }

    function fileInFolder(folderPath, fileName) {
        return new File(folderPath + "/" + fileName);
    }

    function readTextFile(file) {
        if (!file.exists) {
            throw new Error("Could not find " + file.name + ".");
        }
        file.encoding = "UTF-8";
        if (!file.open("r")) {
            throw new Error("Could not open " + file.name + ".");
        }
        var text = file.read();
        file.close();
        return text;
    }

    function candidateFolders() {
        var folders = [];
        var scriptFile = new File($.fileName);
        var scriptFolder = scriptFile.parent;

        // Repo layout: scripts/ScriptUI Panels/KP-Toolkit.jsx
        if (scriptFolder && scriptFolder.parent && scriptFolder.parent.parent) {
            folders.push(scriptFolder.parent.parent.fsName + "/expressions");
        }
        // scripts/KP-Toolkit.jsx
        if (scriptFolder && scriptFolder.parent) {
            folders.push(scriptFolder.parent.fsName + "/expressions");
        }
        if (scriptFolder) {
            folders.push(scriptFolder.fsName + "/expressions");
        }
        try {
            if (app.settings.haveSetting(SETTINGS_SECTION, SETTINGS_KEY)) {
                folders.push(app.settings.getSetting(SETTINGS_SECTION, SETTINGS_KEY));
            }
        } catch (err) {
            // Settings are unavailable in some host states.
        }
        return folders;
    }

    function detectExpressionsFolder() {
        var typed = trim(folderField.text);
        if (folderExists(typed) && fileInFolder(typed, catalog[0].file).exists) {
            return typed;
        }

        var candidates = candidateFolders();
        var i;
        for (i = 0; i < candidates.length; i++) {
            if (folderExists(candidates[i]) && fileInFolder(candidates[i], catalog[0].file).exists) {
                return candidates[i];
            }
        }
        return "";
    }

    function rememberFolder(path) {
        try {
            app.settings.saveSetting(SETTINGS_SECTION, SETTINGS_KEY, path);
        } catch (err) {
            // Ignore settings write failures; the field still holds the path.
        }
    }

    function selectedCatalogItem() {
        if (!list.selection) {
            return null;
        }
        return catalog[list.selection.index];
    }

    function loadSelectedExpression() {
        var item = selectedCatalogItem();
        if (!item) {
            preview.text = "";
            propertyHint.text = "";
            return "";
        }

        propertyHint.text = "Apply to: " + item.property;
        var folderPath = detectExpressionsFolder();
        folderField.text = folderPath;
        if (!folderPath) {
            preview.text = "Choose the expressions folder from this toolkit.";
            return "";
        }

        try {
            var source = readTextFile(fileInFolder(folderPath, item.file));
            preview.text = source;
            return source;
        } catch (err) {
            preview.text = err.toString();
            return "";
        }
    }

    function fillList() {
        var i;
        list.removeAll();
        for (i = 0; i < catalog.length; i++) {
            list.add("item", catalog[i].title);
        }
        list.selection = 0;
        loadSelectedExpression();
    }

    function collectExpressionProperties(comp) {
        var selected = comp.selectedProperties;
        var properties = [];
        var i;
        for (i = 0; i < selected.length; i++) {
            var prop = selected[i];
            if (prop.propertyType === PropertyType.PROPERTY && prop.canSetExpression) {
                properties.push(prop);
            }
        }
        return properties;
    }

    browse.onClick = function () {
        var chosen = Folder.selectDialog("Select the toolkit expressions folder");
        if (chosen) {
            folderField.text = chosen.fsName;
            rememberFolder(chosen.fsName);
            loadSelectedExpression();
        }
    };

    refresh.onClick = function () {
        loadSelectedExpression();
        status.text = "Reloaded the selected expression.";
    };

    list.onChange = function () {
        loadSelectedExpression();
    };

    apply.onClick = function () {
        var applied = 0;
        app.beginUndoGroup("KP Toolkit: Apply Expression");
        try {
            var source = loadSelectedExpression();
            if (!source) {
                throw new Error("Load an expression from the expressions folder first.");
            }

            var comp = app.project ? app.project.activeItem : null;
            if (!(comp instanceof CompItem)) {
                throw new Error("Open a composition first.");
            }

            var properties = collectExpressionProperties(comp);
            if (properties.length === 0) {
                throw new Error("Select a property that can hold an expression, such as Position or Source Text.");
            }

            var i;
            for (i = 0; i < properties.length; i++) {
                properties[i].expression = source;
                properties[i].expressionEnabled = true;
                applied++;
            }
            status.text = "Applied to " + applied + " propert" + (applied === 1 ? "y." : "ies.");
        } catch (err) {
            status.text = err.toString();
            alert("KP Toolkit: " + err.toString() +
                (err.line ? "\nLine: " + err.line : "") +
                (applied > 0 ? "\nSome properties were changed. Use Undo to revert." : ""));
        } finally {
            app.endUndoGroup();
        }
    };

    fillList();
    var detected = detectExpressionsFolder();
    if (detected) {
        folderField.text = detected;
        rememberFolder(detected);
        loadSelectedExpression();
    }

    win.onResizing = win.onResize = function () {
        this.layout.resize();
    };

    if (win instanceof Window) {
        win.center();
        win.show();
    } else {
        win.layout.layout(true);
        win.layout.resize();
    }
})(this);
