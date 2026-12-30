# Animation presets

This folder is for notes and exported After Effects animation presets. The repository does not include binary `.ffx` files. You can save any expression from `expressions/` as a preset on your own machine and reuse it from the Effects & Presets panel.

## Save an expression as a preset

1. Open a composition in After Effects and select a layer.
2. Apply the expression to the property named in the comment at the top of the file. Hold **Alt** (Windows) or **Option** (macOS) and click the property stopwatch, then paste the expression.
3. If the expression uses Slider Controls or Color Controls, add those effects first and rename them exactly as described in the file.
4. Select the property that holds the expression. To keep the controls with the preset, also select those effects in the Effect Controls panel.
5. Choose **Animation > Save Animation Preset...**.
6. Save the `.ffx` file in the User Presets folder After Effects offers, or in another folder you keep for this toolkit.
7. Give the file a clear name, such as `KP Elastic Scale.ffx`.

## Apply a saved preset

1. Select one or more layers.
2. In **Effects & Presets**, open **Animation Presets** (or the folder where you saved the file).
3. Double-click the preset, or drag it onto the selected layers.

If the preset stored expression controls, confirm that the control names still match the names used by the expression.

## Share presets with a project

`.ffx` files are binary. Keep them out of this repository unless the project later decides to publish presets as release assets. For collaboration, share the expression source from `expressions/` so other editors can read and edit the code.

## Compatibility

Presets that contain expressions need the JavaScript expression engine. In After Effects, choose **File > Project Settings > Expressions** and set the engine to **JavaScript**. After Effects 2022 and later are the supported target for this toolkit.
