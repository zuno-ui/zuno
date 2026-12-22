---
"zunoui": patch
---

Try the first 0.1 beta with `npx zunoui@beta`. Install FileUpload, InlineEdit and CodeBlock with `add file-upload`, `add inline-edit` and `add code-block`. FileUpload uses your own upload handler. CodeBlock accepts pre-rendered tokens without adding a client highlighter.

Install the first two layouts with `add app-shell` and `add dashboard-overview`. Imports between compositions now follow `aliases.components`, independently of `aliases.ui`. The React Hook Form and Sonner guides are optional and add no dependencies to your app by default.

When upgrading from alpha.7, keep your configuration and lockfile. Review each copied component with `diff` before applying `update`. Merge local edits manually.
