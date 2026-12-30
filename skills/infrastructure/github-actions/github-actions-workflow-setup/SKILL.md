---
name: github-actions-workflow-setup
description: >
  Analyse, create, and validate GitHub Actions workflows for an existing or
  newly initialized project. Use when setting up CI, adapting GitHub Actions
  to a project's actual stack, or reviewing existing workflow files.
---

# GitHub Actions Workflow Setup

## Arbitrage et renvois

La convention `conventions/devops/github-actions.md` (flux
`dev` -> `stage` -> `main` -> tag `v*`) est le défaut maison
adaptable pour un nouveau projet sans modèle de branches établi.
Le présent skill est la méthode d'adaptation : si le projet a déjà
un modèle réel différent, le modèle du projet prime et on adapte.
Épinglage harmonisé : épingler les actions au minimum par version,
préférer une référence immuable (SHA) quand elle est disponible.
Voir aussi le workflow
`workflows/devops/github-actions-initialization.md`.

## Objective

Create or update GitHub Actions workflows that match the project's actual
build, test, release, and deployment requirements.

This skill provides the technical method for authoring workflow files.
The workflow `github-actions-initialization` coordinates the end-to-end
initialization process when a project needs its `.github/` configuration.

## Scope

Use this skill when:

- initializing `.github/workflows/` for a project;
- adding or changing CI checks;
- adapting GitHub Actions to the project's language, framework, or build tools;
- reviewing an existing GitHub Actions configuration.

Do not use it to create agentic workflows in `agentic-resources/workflows/`.
GitHub Actions workflow files belong to the target project's `.github/`
directory; agentic workflow definitions belong to the resource library.

## Inputs

Inspect the available project context before authoring files:

- existing `.github/` files and repository instructions;
- language, framework, runtime versions, and dependency manifests;
- existing install, lint, test, build, and packaging commands;
- default and release branches, pull request practices, and desired triggers;
- deployment targets, environments, permissions, and approval requirements,
  but only when deployment is in scope.

Do not infer project commands or release policies from a different project.

## Instructions

### 1. Inspect before changing

- Read existing workflow files and preserve compatible configuration.
- Identify whether the request covers CI, release automation, deployment, or
  only GitHub repository configuration.
- Reuse commands already defined by the project where they are appropriate.
- Identify missing information that would change workflow behavior.
- Do not overwrite or remove existing workflow files without authorization.

### 2. Define the workflow scope

- Prefer a CI workflow that validates pull requests and relevant branch pushes.
- Select events and branch filters from the project's actual collaboration
  and release model.
- Keep CI validation separate from release or deployment jobs when their
  permissions, triggers, or approval requirements differ.
- Do not add a deployment workflow during project initialization unless
  deployment was requested and its target and release conditions are known.
- Do not create a workflow that reports success without running a meaningful
  project check.

### 3. Author least-privilege workflows

- Set explicit top-level and job-level `permissions`; use read-only access
  unless a specific operation requires more.
- Request only the permissions needed by each job.
- Use GitHub Environments and their protection rules for deployments when
  the project has configured them.
- Store credentials in GitHub Secrets or another approved secret manager.
  Never place secret values in workflow files, logs, command arguments, or
  generated documentation.
- Avoid `pull_request_target` for workflows that execute code from an
  untrusted pull request. Use it only when its security implications are
  understood and the workflow does not expose privileged operations to that
  code.
- Avoid interpolating untrusted event data directly into shell commands.
- Follow project or organization policy for pinning third-party actions.
  When no policy exists, prefer immutable action references and document
  their upstream versions.
- Limit concurrency cancellation to jobs where cancelling an older run is
  safe.

### 4. Use project-owned checks

- Run the repository's real dependency installation and validation commands.
- Use lockfiles and deterministic installation options when the ecosystem
  provides them.
- Configure runtime versions and caches only when supported by the project.
- If tests, linting, or build commands do not exist, report that gap; do not
  invent a command or silently substitute a no-op check.
- Do not add dependencies or project scripts solely to make a workflow appear
  complete without authorization.

### 5. Validate the result

- Check workflow YAML syntax and GitHub Actions structure using tools already
  available in the project or environment.
- Run `actionlint` when it is already available; do not install tools just
  for this task without authorization.
- Confirm each referenced script, file, matrix value, and environment exists.
- Check that triggers, branch filters, permissions, secrets, and deployment
  gates match the requested behavior.
- Review the final diff for unrelated edits, secret values, and success-shaped
  placeholder steps.
- Report validations that could not be run.

## Constraints

- Respect existing project workflows and repository conventions.
- Do not assume every project needs CI and CD in the same workflow.
- Do not deploy, publish, or modify repository settings unless explicitly
  requested and authorized.
- Do not claim a workflow is validated unless the relevant checks were run.
- Do not copy project-specific branch names, paths, domains, secrets, or
  deployment commands into reusable resources.

## Result

Provide the workflow files created or changed, their triggers and purpose,
the project checks they run, required secrets or permissions (names only),
validation results, and remaining assumptions or gaps.
