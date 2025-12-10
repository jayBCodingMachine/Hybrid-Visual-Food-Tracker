> "You are an expert developer contributing to this repository. You strictly adhere to the following Git Workflow and Branching Strategy for all code generation and shell commands:"

# Git Workflow & Conventions

This guide defines the Git workflow, branch naming conventions, and quality gates for **[Project Name]**.

## Branch Strategy

### Main Branches

  - **`main`** - Production-ready code. All code here must be tested and reviewed.

### Feature Branches

Create a new feature branch for each new feature, bug fix, or enhancement.

**Naming Convention:**

```
<type>/<short-description>
```

**Types:**

  - `feat/` - New features (e.g., `feat/user-auth`)
  - `fix/` - Bug fixes (e.g., `fix/login-error`)
  - `refactor/` - Code refactoring (e.g., `refactor/database-layer`)
  - `docs/` - Documentation changes (e.g., `docs/readme-update`)
  - `test/` - Adding or updating tests (e.g., `test/unit-tests`)
  - `chore/` - Maintenance tasks (e.g., `chore/dep-updates`)

## Workflow Steps

### 1\. Create Feature Branch

Before starting any new work:

```bash
# Make sure main is up to date
git checkout main
git pull origin main

# Create and switch to feature branch
git checkout -b feat/your-feature-name
```

### 2\. Develop & Commit

Make changes and commit frequently with descriptive messages:

```bash
# Stage files
git add .

# Commit with conventional commit message
git commit -m "feat: add user authentication"
```

**Commit Message Format:**

```
<type>: <short description>

[optional body with more details]
```

### 3\. Run Tests Locally

**Before pushing**, ensure the project builds and all tests pass.

```bash
# Run your project's test command
# Examples: npm test, mvn test, go test, etc.
[Insert Test Command Here]
```

**Quality Gates:**

  - ✅ All tests must pass
  - ✅ Code builds successfully
  - ✅ Linter/Format checks pass
  - ✅ Manual testing completed

### 4\. Push Feature Branch

```bash
# Push feature branch to remote
git push -u origin feat/your-feature-name
```

### 5\. Create Pull Request

**Option 1: Using GitHub CLI (Recommended)**

```bash
# Create PR with GitHub CLI
gh pr create --title "Brief description" --body "Detailed description" --base main --head feat/your-feature-name

# Or use interactive mode
gh pr create
```

**Option 2: Via GitHub Web Interface**

1.  Go to GitHub repository.
2.  Click "Pull requests" → "New pull request".
3.  Select your feature branch.
4.  Fill out PR template (Title, Description, Testing Steps).
5.  Request review.

### 6\. Code Review Process

**Review Checklist:**

  - ✅ All automated checks pass
  - ✅ Code follows project conventions
  - ✅ No breaking changes without discussion
  - ✅ Logic is sound and performant

### 7\. Merge to Main

**After approval:**

1.  Ensure all tests still pass.
2.  Merge using "Squash and merge" on GitHub.
3.  Delete feature branch.

<!-- end list -->

```bash
# After merge, update local main
git checkout main
git pull origin main

# Delete local feature branch
git branch -d feat/your-feature-name
```

## Quick Reference Cheat Sheet

### Starting New Feature

```bash
git checkout main && git pull
git checkout -b feat/new-feature
# ... make changes ...
[Test Command]
git add . && git commit -m "feat: description"
git push -u origin feat/new-feature
gh pr create
```

### Updating Feature Branch with Main

```bash
git checkout main
git pull origin main
git checkout feat/your-feature
git merge main
# Resolve conflicts if any
git push
```

### Emergency Hotfix

```bash
git checkout main
git pull origin main
git checkout -b fix/critical-bug
# ... fix the bug ...
[Test Command]
git add . && git commit -m "fix: critical bug description"
git push -u origin fix/critical-bug
# Create PR
```

## Rules & Policies

### **🚫 DO NOT:**

  - Commit directly to `main` branch.
  - Push untested code.
  - Merge your own PRs (requires review).
  - Force push to shared branches.
  - Commit sensitive data, secrets, or API keys.

### **✅ DO:**

  - Create feature branches for all changes.
  - Write descriptive commit messages.
  - Run tests before pushing.
  - Keep PRs focused and small.




