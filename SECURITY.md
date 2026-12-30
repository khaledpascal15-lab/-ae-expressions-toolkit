# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.1.x | Yes |
| 1.0.x | Best effort |

## Scope

This repository contains After Effects expressions and ExtendScript tools that run locally on the editor's machine. They do not include a network service, installer, or bundled credentials.

Please report:

- A script that can overwrite or delete project data outside the action described in its dialog
- An expression or script that executes unexpected code from layer names, file paths, or other project data
- A documentation error that would cause someone to run a script with unsafe privileges

Do not include private client footage, project files, or license keys in a report.

## Reporting a vulnerability

Email **khaledpascal15@gmail.com** with:

- The file name and toolkit version
- After Effects version and operating system
- Steps to reproduce
- The impact you observed

You can also open a GitHub issue for problems that do not expose a security risk. For a suspected vulnerability, email is preferred so the details stay private until a fix is ready.

## What to expect

Reports are reviewed as time allows. If the report is confirmed, a fix is prepared and credited in the changelog unless you ask to remain anonymous.
