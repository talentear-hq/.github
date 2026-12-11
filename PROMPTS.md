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
