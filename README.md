# AE Expressions Toolkit

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/khaledpascal15-lab/-ae-expressions-toolkit?style=social)](https://github.com/khaledpascal15-lab/-ae-expressions-toolkit)

A free collection of Adobe After Effects expressions and ExtendScript tools for video editors. Use the expressions to add motion, reveals, counters, and transitions, and use the scripts to speed up repetitive timeline work. No third-party plugins are required.

## Compatibility

Expressions target the **JavaScript expression engine** in **After Effects 2022 and later**. In After Effects, choose **File > Project Settings > Expressions** and set the engine to **JavaScript**. Projects saved from older versions may still open with Legacy ExtendScript, which can reject modern expression syntax.

Scripts are written in ES3-compatible ExtendScript and run from **File > Scripts** or as ScriptUI panels.

## Install

1. Download the repository with **Code > Download ZIP**, or clone it:
   ```bash
   git clone https://github.com/khaledpascal15-lab/-ae-expressions-toolkit.git
   ```
2. Extract the archive if you downloaded a ZIP.
3. Copy an expression from `expressions/` into a property, or run a script from `scripts/`.
4. Optional: install the dockable panel.
   - Copy `scripts/ScriptUI Panels/KP-Toolkit.jsx` into the After Effects `Scripts/ScriptUI Panels` folder.
   - Restart After Effects and open **Window > KP-Toolkit.jsx**.
   - If the panel cannot find the library, click **Browse** and select this repository's `expressions` folder.

On macOS, ScriptUI Panels are typically under `/Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels`. On Windows, they are typically under `C:\Program Files\Adobe\Adobe After Effects <version>\Support Files\Scripts\ScriptUI Panels`.

## Using expressions

1. Open a composition in After Effects and select a layer.
2. Find the property listed in the comment at the top of the expression file. For example, press **P** for Position, **S** for Scale, **R** for Rotation, or **T** for Opacity.
3. Hold **Alt** (Windows) or **Option** (macOS) and click the stopwatch next to the property.
4. Paste the entire contents of one expression file.
5. Press **Enter** on the numeric keypad, or click outside the expression field, to apply it.
6. Edit the values in the settings at the top of the expression to adjust the result.

Use only one expression per property. If a property already has an expression, save a copy before replacing it.

To use optional slider controls, select the layer and choose **Effect > Expression Controls > Slider Control**, then rename the effect exactly as described in the expression.

## Using scripts

**Run once:** In After Effects, choose **File > Scripts > Run Script File...** and select a `.jsx` file from the `scripts` folder.

**Install as a panel:** Copy a ScriptUI script into `Scripts/ScriptUI Panels`, restart After Effects, and open it from the **Window** menu.

Each script groups its changes into a single undo step. If you are not happy with the result, use **Edit > Undo**.

## Expressions

| File | Apply to | What it does |
| --- | --- | --- |
| [01-inertial-bounce.js](expressions/01-inertial-bounce.js) | Position, Scale, Rotation | Adds an overshoot that settles after the last keyframe. |
| [02-smooth-wiggle.js](expressions/02-smooth-wiggle.js) | Numeric properties | Creates smooth motion, optionally driven by amplitude and frequency sliders. |
| [03-loop-out-variants.js](expressions/03-loop-out-variants.js) | Keyframed properties | Loops with cycle, pingpong, offset, or continue modes. |
| [04-auto-fade.js](expressions/04-auto-fade.js) | Opacity | Fades a layer in and out from its In and Out points. |
| [05-typewriter.js](expressions/05-typewriter.js) | Source Text | Reveals text character by character with an optional cursor. |
| [06-counter.js](expressions/06-counter.js) | Source Text | Animates a number with separators, decimals, prefix, and suffix. |
| [07-position-follow.js](expressions/07-position-follow.js) | Position | Makes layers follow a layer named **Leader** with a delay. |
| [08-constant-stroke-width.js](expressions/08-constant-stroke-width.js) | Stroke Width | Keeps shape strokes consistent when the artwork is scaled. |
| [09-look-at-target.js](expressions/09-look-at-target.js) | Rotation (2D) | Points a layer toward a layer named **Target**. |
| [10-pop-in-scale.js](expressions/10-pop-in-scale.js) | Scale | Pops a layer in from zero with a slight overshoot. |
| [11-elastic-scale.js](expressions/11-elastic-scale.js) | Scale | Scales a layer in from zero with a decaying elastic overshoot. |
| [12-squash-stretch-bounce.js](expressions/12-squash-stretch-bounce.js) | Scale | Stretches with motion and squashes when a bounce reverses direction. |
| [13-random-flicker-opacity.js](expressions/13-random-flicker-opacity.js) | Opacity | Holds random opacity steps and occasional dropouts for a glitch flicker. |
| [14-auto-scale-text-box.js](expressions/14-auto-scale-text-box.js) | Scale | Resizes a background from the text layer bounds using `sourceRectAtTime`. |
| [15-time-remap-freeze-hold.js](expressions/15-time-remap-freeze-hold.js) | Time Remap | Freezes a frame at a hold time, optionally for a set duration. |
| [16-clock-timer.js](expressions/16-clock-timer.js) | Source Text | Displays a count-up or countdown clock as `mm:ss`. |
| [17-path-follow-orientation.js](expressions/17-path-follow-orientation.js) | Rotation | Orients a layer along the tangent of a mask path. |
| [18-attach-to-corner.js](expressions/18-attach-to-corner.js) | Position | Pins a layer to another layer's corner without parenting. |
| [19-color-cycle-sliders.js](expressions/19-color-cycle-sliders.js) | Color | Cycles hue over time, with optional speed and color sliders. |
| [20-audio-amplitude-scale.js](expressions/20-audio-amplitude-scale.js) | Scale | Scales a layer from Convert Audio to Keyframes amplitude. |

## Scripts

| File | What it does |
| --- | --- |
| [01-batch-rename-layers.jsx](scripts/01-batch-rename-layers.jsx) | Renames selected layers with a prefix, numbering, and optional suffix. |
| [02-trim-comps-or-precompose.jsx](scripts/02-trim-comps-or-precompose.jsx) | Trims compositions to their work areas, or precomposes each selected layer. |
| [03-pop-in-scale.jsx](scripts/03-pop-in-scale.jsx) | Adds eased Scale keyframes with adjustable overshoot and stagger. |
| [04-set-comps-fps-resolution.jsx](scripts/04-set-comps-fps-resolution.jsx) | Sets frame rate and resolution on all, selected, or active compositions. |
| [05-sequence-layers.jsx](scripts/05-sequence-layers.jsx) | Places selected layers one after another with a frame offset. |
| [06-null-controller.jsx](scripts/06-null-controller.jsx) | Creates a null and parents the selected layers to it. |
| [KP-Toolkit.jsx](scripts/ScriptUI%20Panels/KP-Toolkit.jsx) | Dockable panel that applies any library expression to the selected property. |

Notes:

- The scripts skip locked layers. The pop-in script also skips layers that already have Scale keyframes or an enabled Scale expression.
- Trimming uses the English **Trim Comp to Work Area** command. Trimming a nested composition can affect timing in the parent composition.
- Changing composition resolution does not scale layers. Check the layout after a batch resize.
- Sequencing moves each layer so its In point follows the previous Out point, plus the offset.

## Demos (coming soon)

Screen recordings of the expressions and scripts will be added here. This section is a placeholder until those captures are ready.

- Inertial bounce
- Elastic scale
- Squash and stretch
- Typewriter and counter
- Clock / timer
- KP Toolkit panel

## Animation presets

See [presets/README.md](presets/README.md) for how to save any expression as an After Effects `.ffx` animation preset. Binary preset files are not stored in this repository.

## Français

**AE Expressions Toolkit** est une collection gratuite d'expressions et de scripts Adobe After Effects pour les monteurs vidéo.

- **Compatibilité :** After Effects 2022 ou version ultérieure, avec le moteur d'expressions **JavaScript** (**Fichier > Paramètres du projet > Expressions**).
- **Expressions :** maintenez **Alt** (Windows) ou **Option** (macOS) et cliquez sur le chronomètre de la propriété, puis collez le contenu d'un fichier du dossier `expressions`.
- **Scripts :** choisissez **Fichier > Scripts > Exécuter le fichier de script**. Pour installer un panneau, copiez le script dans `Scripts/ScriptUI Panels`, redémarrez After Effects et ouvrez-le depuis le menu **Fenêtre**.
- Le panneau **KP-Toolkit** applique une expression de la bibliothèque à la propriété sélectionnée.
- Le projet est distribué sous licence MIT. Consultez les commentaires au début de chaque fichier pour connaître son utilisation.

## العربية

<div dir="rtl">

**AE Expressions Toolkit** مجموعة مجانية من التعبيرات (Expressions) والسكربتات لبرنامج Adobe After Effects، تساعد محرري الفيديو على إنشاء الحركة وتسريع العمل.

- **التوافق:** After Effects 2022 أو أحدث، مع محرك التعبيرات **JavaScript** من **File > Project Settings > Expressions**.
- **التعبيرات:** اضغط مع الاستمرار على **Alt** في ويندوز أو **Option** في ماك، وانقر على أيقونة الساعة بجانب الخاصية المطلوبة، ثم الصق محتوى أحد الملفات الموجودة في مجلد `expressions`.
- **السكربتات:** من القائمة اختر **File > Scripts > Run Script File** ثم اختر ملفاً من مجلد `scripts`. لتثبيت السكربت كلوحة، انسخه إلى مجلد `Scripts/ScriptUI Panels` وأعد تشغيل البرنامج، ثم افتحه من قائمة **Window**.
- لوحة **KP-Toolkit** تطبّق أي تعبير من المكتبة على الخاصية المحددة.
- المشروع متاح بموجب رخصة MIT.

</div>

## Contributing

Suggestions, bug reports, and new expressions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

Released under the [MIT License](LICENSE). You can use these tools in personal and commercial projects.

## Author

**Khaled Pascal**, professional video editor

- Website: [khaledpascal.com](https://khaledpascal.com)
- X: [@Khaledvfx](https://x.com/Khaledvfx)
