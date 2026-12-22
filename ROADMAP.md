# Zuno UI roadmap

## F2 complete · preparing 0.1.0-beta.1

The [inventory](compatibility.json) contains 91 stable components, including 58 official families and 33 Zuno additions. Two optional integrations and two installable blocks are tracked separately. [Review the F2 checks](docs/reviews/f2.md).

| Area | Delivered |
| --- | --- |
| Data entry | [FileUpload](registry/components/file-upload.tsx) with an external upload handler, cancellation and retries |
| Editing and display | [InlineEdit](registry/components/inline-edit.tsx) with validation and asynchronous save, and [CodeBlock](registry/components/code-block.tsx) with copy and wrapping |
| Integrations | [React Hook Form with Field and a themed Sonner toaster](apps/docs/src/app/docs/integrations) |
| Blocks | [App Shell](registry/components/app-shell.tsx) and [Dashboard Overview](registry/components/dashboard-overview.tsx) |

## Beta and stable release

1. Review the [version PR checklist](.changeset/README.md#release-checklist) and publish the first opt-in beta under the npm `beta` tag. The existing `latest` tag stays on alpha during this review.
2. Check the deployed [gallery](https://zunoui.dev/components), [theme builder](https://zunoui.dev/create), public registry and installed beta package together. Test a clean install and an [upgrade from alpha.7](docs/compatibility.md). Collect reports about local edits, aliases, themes and the new controls.
3. Resolve migration and accessibility regressions, then leave prerelease mode for `0.1.0`. Reserve `1.0.0` for the longer-term API contract.

## Help shape the roadmap

[Share a use case](https://github.com/zuno-ui/zuno/discussions/categories/ideas) or [propose a component](https://github.com/zuno-ui/zuno/issues/new?template=component_request.yml). Include the task a user needs to complete and an example of where the existing components fall short.

[Good first issues](https://github.com/zuno-ui/zuno/labels/good%20first%20issue) · [Contributing](CONTRIBUTING.md) · [Project showcase](https://github.com/zuno-ui/zuno/discussions/categories/show-and-tell)
