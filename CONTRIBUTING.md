# Contributing

This document defines how we use GitHub for project management across the organization.

It is intentionally process-focused. Technical implementation rules belong to each repository's own `CONTRIBUTING.md`.

## Discussions

Use Discussions for exploration and conversation before work is ready to be implemented.

Typical uses:

- Feature requests.
- Questions and answers.
- Brainstorming.
- Show and tell.
- Announcements.
- General topics.

When requirements become clear and actionable, convert the outcome into an issue.

## Issues

Use issues only for clear, actionable work.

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

Use `<issue-id>-<short-description>`.

This improves traceability and makes parallel work easier to manage.

### PRs must be linked to an issue

Every PR should be linked to an issue.

This ensures the change responds to an approved need and keeps historical context.

### Semantic versioning and PR titles

Repositories follow semantic versioning.

We use squash merge, so the PR title becomes the final commit message and release changelog entry.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) in PR titles.

## Security

For security vulnerabilities, follow the Security Policy.
