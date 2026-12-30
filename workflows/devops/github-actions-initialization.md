# GitHub Actions Initialization Workflow

## Arbitrage et renvois

La convention `conventions/devops/github-actions.md` (flux
`dev` -> `stage` -> `main` -> tag `v*`) est le défaut maison
adaptable pour un nouveau projet sans modèle de branches établi.
Si le projet a déjà un modèle réel différent, le modèle du projet
prime et on adapte, selon la méthode du skill
`skills/infrastructure/github-actions/github-actions-workflow-setup/SKILL.md`. Épinglage
harmonisé : épingler les actions au minimum par version, préférer
une référence immuable (SHA) quand elle est disponible.

## Objective

Initialize or extend a project's `.github/` configuration with GitHub Actions
that validate the project's real code and build process.

This workflow coordinates project inspection, decisions, file creation, and
validation. The `github-actions-workflow-setup` skill owns the technical
instructions for authoring GitHub Actions workflow files.

This workflow does not define or execute GitHub Actions itself. GitHub Actions
files created in the target project belong under `.github/workflows/`.

## Trigger

- A user requests GitHub Actions CI setup for a new or existing project.
- Project initialization requires a CI workflow and the user has authorized
  its creation.
- A user requests a change to an existing GitHub Actions setup.

Adding deployment automation, release publication, repository rules, or
GitHub settings requires explicit scope and applicable authorization.

## Inputs

Use available project context to identify:

- project root and existing `.github/` configuration;
- language, framework, runtime, manifests, and lockfiles;
- real install, lint, test, build, and packaging commands;
- relevant branches and pull request events;
- any explicit release or deployment requirements;
- applicable project instructions, policies, and repository conventions.

Missing information is not a reason to invent project behavior. Continue with
independent, safe CI work and request arbitration only when an unresolved
choice changes workflow behavior or permissions.

## Responsibilities

- The project initializer coordinates the requested project setup.
- This workflow determines and validates the GitHub Actions initialization
  process.
- The `github-actions-workflow-setup` skill provides technical authoring
  guidance.
- The human user approves consequential release, deployment, permission, and
  production decisions.

Do not create a new agent role for this task. Do not duplicate the general
project initialization responsibility.

## Steps

### 1. Inspect the repository

- Read repository instructions and inspect the current Git status.
- Locate existing `.github/` files, especially `.github/workflows/`.
- Identify project manifests, lockfiles, scripts, and available tests.
- Read existing workflows before proposing replacements.
- Record which checks are actually available and which are absent.

If existing files may be overwritten or removed, preserve them and ask before
making a destructive change.

### 2. Establish the requested scope

Distinguish between:

- **CI:** checks on pull requests and/or pushes;
- **release automation:** preparation or publication of a versioned release;
- **CD:** deployment to a specified environment;
- **GitHub configuration:** repository-specific settings outside workflow
  files.

For a request limited to initializing CI, do not add release or deployment
automation. If a necessary trigger, branch policy, or deploy target is unknown,
make no irreversible assumption; ask for the smallest required decision.

### 3. Plan the files

- Keep GitHub Actions YAML under `.github/workflows/`.
- Add only the files needed for the requested behavior.
- Use the `github-actions-workflow-setup` skill for workflow-specific
  implementation details.
- Base commands and runtime versions on the inspected project.
- Keep release and deployment jobs separate from ordinary CI when their
  permissions or approval requirements differ.
- Do not confuse these project files with agentic workflow definitions in
  `agentic-resources/workflows/`.

### 4. Create or update workflows

- Preserve unrelated existing `.github/` configuration.
- Run meaningful project checks that already exist.
- Do not create no-op steps that make a workflow pass without validating the
  project.
- Use explicit minimal permissions and protect secrets.
- Add deployment jobs only when explicitly requested, with a known target,
  trigger, credentials source, and approval policy.
- Do not commit credentials or echo secret values.

### 5. Validate

- Validate YAML syntax and GitHub Actions structure with available tools.
- Run `actionlint` if already installed.
- Verify referenced scripts and project commands exist.
- Confirm the event triggers, branch filters, permissions, and deployment
  gates match the agreed scope.
- Inspect the diff for accidental changes and secret material.
- Report any validation that could not be performed; do not describe an
  untested workflow as verified.

Do not install validation tooling, change repository settings, push, publish,
or deploy unless explicitly authorized.

## Failure handling

- If no meaningful project check exists, report that limitation instead of
  generating a passing no-op workflow.
- If an existing workflow conflicts with the requested setup, preserve it and
  explain the conflict before replacing behavior.
- If required deployment decisions or permissions are missing, complete only
  independent CI setup and leave deployment unconfigured.
- If validation fails, identify the failing file or check and correct it when
  safe; otherwise report the blocker and the next required action.

## Outputs

- Project-specific `.github/` files created or updated.
- Summary of triggers, jobs, and actual project commands used.
- Required secret names and permissions, without secret values.
- Validation results and any checks not available.
- Open decisions or limitations, especially for release and deployment.

## Success criteria

- Only the requested GitHub configuration was changed.
- Existing project commands and conventions were respected.
- Workflows do not claim success without meaningful checks.
- Permissions and secret handling follow least privilege.
- YAML and available workflow validation checks pass, or remaining failures
  are clearly reported.
- Release and deployment behavior is absent unless explicitly requested and
  sufficiently specified.
