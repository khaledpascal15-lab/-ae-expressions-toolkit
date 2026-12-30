# AE Expressions Toolkit

A free collection of Adobe After Effects expressions and ExtendScript tools for video editors. Use the expressions to add motion, reveals, counters, and transitions, and use the scripts to speed up repetitive timeline work. No third-party plugins are required.

## Download

Click **Code > Download ZIP** on GitHub and extract the archive, or open an individual file and copy its contents.

## Using expressions

1. Open a composition in After Effects and select a layer.
2. Find the property listed in the comment at the top of the expression file. For example, press **P** for Position, **S** for Scale, **R** for Rotation, or **T** for Opacity.
3. Hold **Alt** (Windows) or **Option** (macOS) and click the stopwatch next to the property.
4. Paste the entire contents of one expression file.
5. Press **Enter** on the numeric keypad, or click outside the expression field, to apply it.
6. Edit the values in the settings at the top of the expression to adjust the result.

Use only one expression per property. If a property already has an expression, save a copy before replacing it.

## Using scripts

**Run once:** In After Effects, choose **File > Scripts > Run Script File...** and select a `.jsx` file from the `scripts` folder.

**Install as a panel:** Copy the script into the `Support Files/Scripts/ScriptUI Panels` folder inside your After Effects installation folder, then restart After Effects. Open it from the **Window** menu. On macOS, this is typically under `/Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels`.

Each script groups its changes into a single undo step. If you are not happy with the result, use **Edit > Undo**. The scripts are written in ES3-compatible ExtendScript for compatibility with the After Effects scripting engine.

## Expressions

| File | Apply to | What it does |
| --- | --- | --- |
| [01-inertial-bounce.js](expressions/01-inertial-bounce.js) | Position, Scale, Rotation | Adds an overshoot that settles after the last keyframe. Requires at least two keyframes. |
| [02-smooth-wiggle.js](expressions/02-smooth-wiggle.js) | Position, Scale, Rotation, and other numeric properties | Creates smooth motion, optionally controlled by **Wiggle Amplitude** and **Wiggle Frequency** Slider Controls. |
| [03-loop-out-variants.js](expressions/03-loop-out-variants.js) | Keyframed properties | Loops with cycle, pingpong, offset, or continue modes. |
| [04-auto-fade.js](expressions/04-auto-fade.js) | Opacity | Fades a layer in and out based on its In and Out points. |
| [05-typewriter.js](expressions/05-typewriter.js) | Source Text | Reveals text character by character with an optional cursor. |
| [06-counter.js](expressions/06-counter.js) | Source Text | Animates a number with thousands separators, decimals, and optional prefix and suffix. |
| [07-position-follow.js](expressions/07-position-follow.js) | Position | Makes layers follow a layer named **Leader** with a delay, creating a trail. |
| [08-constant-stroke-width.js](expressions/08-constant-stroke-width.js) | Shape layer Stroke Width | Keeps strokes consistent when the layer, its parents, or its shape groups are scaled. |
| [09-look-at-target.js](expressions/09-look-at-target.js) | Rotation (2D) | Points a layer toward a layer named **Target**. |
| [10-pop-in-scale.js](expressions/10-pop-in-scale.js) | Scale | Pops a layer in from zero with a slight overshoot, starting at its In point. |

To use optional slider controls, select the layer and choose **Effect > Expression Controls > Slider Control**, then rename the effect exactly as described in the expression.

## Scripts

| File | What it does |
| --- | --- |
| [01-batch-rename-layers.jsx](scripts/01-batch-rename-layers.jsx) | Opens a dialog to rename selected layers from top to bottom using a prefix, numbering, and optional suffix. Can keep original names. |
| [02-trim-comps-or-precompose.jsx](scripts/02-trim-comps-or-precompose.jsx) | Trims the active composition, or several compositions selected in the Project panel, to their work areas. Alternatively, puts each selected layer into its own precomposition and keeps the layer's name. |
| [03-pop-in-scale.jsx](scripts/03-pop-in-scale.jsx) | Adds Scale keyframes with Easy Ease to selected layers, with adjustable duration, overshoot, and stagger. |

Notes:

- The scripts skip locked layers. The pop-in script also skips layers that already have Scale keyframes or an enabled Scale expression.
- Trimming uses the English **Trim Comp to Work Area** command. Trimming a composition that is nested in another composition can affect the timing in the parent composition, so check nested uses first.
- When several precompositions would have the same project name, the script adds a number to the duplicate precomposition names. The timeline layer still keeps its original name.

## Français

**AE Expressions Toolkit** est une collection gratuite d'expressions et de scripts Adobe After Effects pour les monteurs vidéo.

- **Expressions :** maintenez **Alt** (Windows) ou **Option** (macOS) et cliquez sur le chronomètre de la propriété, puis collez le contenu d'un fichier du dossier `expressions`.
- **Scripts :** choisissez **Fichier > Scripts > Exécuter le fichier de script**. Pour installer un panneau, copiez le script dans `Scripts/ScriptUI Panels`, redémarrez After Effects et ouvrez-le depuis le menu **Fenêtre**.
- Le projet est distribué sous licence MIT. Consultez les commentaires au début de chaque fichier pour connaître son utilisation.

## العربية

<div dir="rtl">

**AE Expressions Toolkit** مجموعة مجانية من التعبيرات (Expressions) والسكربتات لبرنامج Adobe After Effects، تساعد محرري الفيديو على إنشاء الحركة وتسريع العمل.

- **التعبيرات:** اضغط مع الاستمرار على **Alt** في ويندوز أو **Option** في ماك، وانقر على أيقونة الساعة بجانب الخاصية المطلوبة، ثم الصق محتوى أحد الملفات الموجودة في مجلد `expressions`.
- **السكربتات:** من القائمة اختر **File > Scripts > Run Script File** ثم اختر ملفاً من مجلد `scripts`. لتثبيت السكربت كلوحة، انسخه إلى مجلد `Scripts/ScriptUI Panels` وأعد تشغيل البرنامج، ثم افتحه من قائمة **Window**.
- المشروع متاح بموجب رخصة MIT.

</div>

## Contributing

Suggestions, bug reports, and new expressions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE). You can use these tools in personal and commercial projects.

## Author

**Khaled Pascal**, professional video editor

- Website: [khaledpascal.com](https://khaledpascal.com)
- X: [@Khaledvfx](https://x.com/Khaledvfx)
