# Contributing

Thank you for helping improve AE Expressions Toolkit. You can contribute in English, French, or Arabic.

## Reporting bugs

Open an issue and include your After Effects version, operating system, the file involved, the steps to reproduce the problem, and any error message. Avoid uploading private client footage or project files.

## Submitting changes

1. Fork the repository and create a branch for your change.
2. Put each expression in its own `.js` file in `expressions/`, and each script in its own `.jsx` file in `scripts/`.
3. Start each expression with a comment explaining which property to use and any required setup.
4. Write scripts in ES3-compatible ExtendScript: use `var` and regular functions. Do not use arrow functions, template literals, `let`, `const`, or newer library methods.
5. Wrap script changes in `app.beginUndoGroup()` and `app.endUndoGroup()`, and handle errors.
6. Test your change in After Effects when possible, and check expression syntax with `node .github/scripts/check-expressions.js`.
7. Update the README if you add, remove, or rename an item.
8. Open a pull request describing the change. Use the pull request template.

Only submit content that you wrote or have the right to share. By contributing, you agree that your contribution is released under the [MIT License](LICENSE).
