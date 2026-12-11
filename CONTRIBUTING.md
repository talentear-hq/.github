# Contributing

This document defines how we use GitHub for project management across the organization.

See each repository's `DEVELOPMENT.md` for its technical workflow and validation steps, when available.

## Discussions

Use Discussions for exploration and conversation before work is ready to be implemented.

Typical uses:

- Feature requests.
- Questions and answers.
- Brainstorming.
- Show and tell.
- Announcements.
- General topics.

Once a discussion reaches a decision, open a pull request directly if the change is small and ready to review. Open an issue when the outcome needs to be prioritized, assigned, broken down, or tracked separately. Link the discussion from the pull request or issue and summarize the decision there.

## Issues

Use issues to track clear, actionable work. If several pull requests contribute to an issue, link them and close the issue when its scope is complete.

To draft an issue with an assistant, use the [issue drafting prompt](https://github.com/talentear-hq/.github/blob/main/PROMPTS.md#draft-an-issue).

Issue types:

- Functional: Bug, Feature, Enhancement, Infrastructure, Documentation, Testing, Code Quality.
- Hierarchical: Epic, Task.

Hierarchy rules:

- Epic:
    - No parent issue.
    - Children must be functional issues.
    - Must not contain Task issues directly.
- Functional issues:
    - Can belong to an Epic.
    - Can have Task issues.
    - Must describe specific and ready-to-implement work.
- Task:
    - Must have a functional issue as parent.
    - Cannot have child issues.

If an issue is opened only to discuss ideas, move that conversation to Discussions.

Issue type access policy:

- Non-organization members can open only Bug issues.
- Other issue types are reserved for organization members.
- Non-member non-bug submissions should be redirected to Discussions.

## Projects

Use a single shared organization project to prioritize and track work across repositories.

## Milestones

Use milestones for major phases (for example MVP, public release).

After public release, milestones are optional and should only be used when they add clear value.

## Pull requests

### Branch naming recommendation

Use a short, descriptive branch name. When a branch addresses an existing issue, you can use `<issue-id>-<short-description>`.

### PR description

Explain what changed, why it matters, and how you verified it. Mention any relevant checks you could not run. Link an existing issue or discussion when it provides context. An issue is optional.

### Semantic versioning and PR titles

Repositories follow semantic versioning.

We use squash merge, so the PR title becomes the final commit message and release changelog entry.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) in PR titles.

## Security

For security vulnerabilities, follow the Security Policy.
