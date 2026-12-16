# Prompts

## Draft an issue

Fill in the three inputs and paste this prompt into an assistant with access to the repository or GitHub.

```text
Draft a Talentear GitHub issue in English.

Target repository: <owner/repo>
Issue type: <type>
Source notes: <describe the work or link to its context>

Read the issue form for this type from the target repository's default branch. Look in .github/ISSUE_TEMPLATE and match the form by its type. Use the organization's forms at https://github.com/talentear-hq/.github/tree/main/.github/ISSUE_TEMPLATE when the target has no local issue templates or template chooser configuration. If you cannot access the applicable form or identify a match, ask me for the YAML.

Use the form's labels, field order, required fields, and allowed choices. Omit optional fields when the source material provides nothing to put in them. Include a parent issue reference for a Task when available. Apply a form's title prefix if it specifies one.

Base the draft on the source material. Keep the scope and completion criteria concrete where the form asks for them. If required information is missing, ask only for what you need to complete the draft. Use a form option such as Not Sure only when it accurately reflects the available information.

Return a concise title and the Markdown issue body, or title alone when the form and available details allow it. Return the draft for review and leave submission to me.
```

## Draft a pull request

Paste this prompt into the session where you completed the work. Name the target repository or task only if the scope could be ambiguous.

```text
Draft a Talentear pull request in English for the work completed in this session.

Use the conversation to identify the target repository, the changes, their purpose, and the checks already performed. Keep changes in other repositories separate. If the scope is clear, draft immediately without inspecting the diff again. If essential context is missing, consult only the relevant files or diff, then ask only if you still cannot identify what belongs in the PR.

Use the repository's PR template or, if it has none, https://github.com/talentear-hq/.github/blob/main/.github/pull_request_template.md.

Use issue or discussion references only when already known and relevant. Do not search for them or ask whether one exists. Do not run or rerun checks to prepare the draft. Report only known results and any relevant checks that could not run. If verification is unknown, say so briefly.

Return only these three items ready to copy.

1. A short, descriptive branch name. If the change addresses a known issue, you may use <issue-id>-<short-description>.
2. A Conventional Commits title suitable for the squash commit and release changelog. Choose the type based on what the repository delivers and how the change affects its consumers. For example, in a repository that provides conformance fixtures, use feat for new coverage, fix for an incorrect expectation, and test for internal tests of the fixture format.
3. The Markdown body in a code block. Preserve the template headings and order. Replace comments with concise details about what changed, why it matters, the impact on consumers, and verification.

Leave branch creation, commits, pushes, and submission to me.
```

## Draft a discussion

Fill in the three inputs and paste this prompt into an assistant with access to the repository or GitHub.

```text
Draft a Talentear GitHub discussion in English.

Target repository: <owner/repo>
Discussion type: <type>
Source notes: <describe the topic or link to its context>

Read the discussion template for this type from the target repository's default branch. Look in .github/DISCUSSION_TEMPLATE and match the template by its type. Use the organization's templates at https://github.com/talentear-hq/.github/tree/main/.github/DISCUSSION_TEMPLATE when the target has no local discussion templates or chooser configuration. If you cannot access the applicable template or identify a match, ask me for the YAML.

Use the template's labels, field order, and required fields. Omit optional fields when the source material provides nothing to put in them. For an idea, describe the problem before any proposed solution and include alternatives only when known. For Q&A, direct bug reports to issues instead.

Base the draft on the source material. If essential information is missing, ask only for what you need to complete the draft.

Return a concise title and the Markdown discussion body. Return the draft for review and leave submission to me.
```
