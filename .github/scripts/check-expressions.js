#!/usr/bin/env node
// Syntax-check every After Effects expression in expressions/*.js.
// Expressions are not complete Node programs (they rely on AE globals and
// often end with a bare value), so each file is wrapped in a function
// before being parsed with the same approach as `node --check`.

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const repoRoot = path.resolve(__dirname, "..", "..");
const expressionsDir = path.join(repoRoot, "expressions");

function listExpressionFiles(dir) {
    if (!fs.existsSync(dir)) {
        throw new Error("Missing expressions directory: " + dir);
    }
    return fs
        .readdirSync(dir)
        .filter(function (name) {
            return name.endsWith(".js");
        })
        .sort()
        .map(function (name) {
            return path.join(dir, name);
        });
}

function wrapExpression(source) {
    // A function wrapper makes a trailing expression value legal JavaScript
    // while still catching real syntax errors.
    return "function __aeExpression() {\n" + source + "\n}\n";
}

function checkFile(filePath) {
    const source = fs.readFileSync(filePath, "utf8");
    const wrapped = wrapExpression(source);
    const tempFile = path.join(
        os.tmpdir(),
        "ae-expr-check-" + path.basename(filePath)
    );
    fs.writeFileSync(tempFile, wrapped, "utf8");

    const result = spawnSync(process.execPath, ["--check", tempFile], {
        encoding: "utf8"
    });

    try {
        fs.unlinkSync(tempFile);
    } catch (err) {
        // Temporary file cleanup is best-effort.
    }

    if (result.status !== 0) {
        const details = (result.stderr || result.stdout || "Unknown parse error").trim();
        return details.replace(tempFile, filePath);
    }
    return null;
}

function main() {
    const files = listExpressionFiles(expressionsDir);
    if (files.length === 0) {
        console.error("No .js expression files found in expressions/.");
        process.exit(1);
    }

    let failed = 0;
    for (let i = 0; i < files.length; i++) {
        const filePath = files[i];
        const relative = path.relative(repoRoot, filePath);
        const error = checkFile(filePath);
        if (error) {
            failed++;
            console.error("FAIL  " + relative);
            console.error(error);
            console.error("");
        } else {
            console.log("OK    " + relative);
        }
    }

    if (failed > 0) {
        console.error(failed + " expression file(s) failed the syntax check.");
        process.exit(1);
    }

    console.log("Checked " + files.length + " expression file(s).");
}

main();
