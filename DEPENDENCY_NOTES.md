# Dependency maintenance

The plan viewer loads ExcelJS on demand and reads workbooks with
`Workbook.xlsx.load()`. The lockfile retains ExcelJS 4.4.0 and its browser build.

Scoped npm overrides update the archive dependencies declared by ExcelJS.
`unzipper` 0.12.5 is above the advisory's fixed minimum of 0.12.4.
The existing Archiver and ZIP stream versions use `glob` 14.0.9.
This version includes the fix introduced in 14.0.6.

Remove these overrides when ExcelJS declares patched dependencies itself.
Review newer upstream versions with the parser tests, production build, and
`npm audit --audit-level=moderate`. Verify that an exported workbook still opens
in the built app.

Sources

- [GitHub advisory for unzipper](https://github.com/advisories/GHSA-2756-j7rr-9464)
- [GitHub advisory for glob](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g)
