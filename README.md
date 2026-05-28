# Commit Lint CLI

A lightweight CLI tool to validate git commit messages against [Conventional Commits](https://www.conventionalcommits.org/) standards.

## Features

- ✅ Validate commit messages against conventional commit format
- 🎯 Support for all standard commit types
- 📏 Check message length and formatting rules
- 🔍 Lint from string, file, or last git commit
- 🚀 Zero dependencies
- ⚡ Fast and simple

## Installation

```bash
npm install -g commit-lint-cli
```

Or use directly with npx:

```bash
npx commit-lint-cli "feat: add new feature"
```

## Usage

### Lint a commit message string
```bash
commitlint "feat: add user authentication"
```

### Lint from a file
```bash
commitlint -f .git/COMMIT_EDITMSG
```

### Lint the last git commit
```bash
commitlint --last
```

## Conventional Commit Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Valid Types

- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, missing semicolons, etc.)
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Adding or updating tests
- `build` - Build system or external dependency changes
- `ci` - CI/CD configuration changes
- `chore` - Other changes that don't modify src or test files
- `revert` - Revert a previous commit

## Rules

1. **Type is required** - Must be one of the valid types listed above
2. **Colon and space required** - Format: `type: description` or `type(scope): description`
3. **Description required** - Cannot be empty
4. **Lowercase description** - Should start with lowercase letter
5. **No period at end** - Description should not end with a period
6. **Length limits** - First line ≤ 100 characters, body lines ≤ 100 characters
7. **Blank line** - Second line must be blank if body exists

## Examples

### ✓ Valid commits

```bash
commitlint "feat: add user authentication"
commitlint "fix(api): resolve null pointer exception"
commitlint "docs: update README with installation steps"
commitlint "refactor(core): simplify error handling logic"
```

### ✗ Invalid commits

```bash
# Missing type
commitlint "add user authentication"

# Invalid type
commitlint "feature: add user authentication"

# Missing description
commitlint "feat:"

# Uppercase description
commitlint "feat: Add user authentication"

# Period at end
commitlint "feat: add user authentication."

# Too long
commitlint "feat: this is a very long commit message that exceeds the maximum allowed length of one hundred characters"
```

## Use as Git Hook

Add to `.git/hooks/commit-msg`:

```bash
#!/bin/sh
commitlint -f "$1" || exit 1
```

Make it executable:
```bash
chmod +x .git/hooks/commit-msg
```

## Exit Codes

- `0` - Commit message is valid
- `1` - Commit message is invalid
- `2` - Invalid arguments or file not found

## Use Cases

- Enforce commit message standards in teams
- Pre-commit hooks for quality control
- CI/CD pipeline validation
- Automated changelog generation preparation
- Code review automation

## License

MIT

## Author

Jerrytriple8
