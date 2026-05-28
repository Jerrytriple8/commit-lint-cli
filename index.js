/**
 * Lint a git commit message against conventional commit standards
 * @param {string} message - The commit message to lint
 * @returns {Object} - { valid: boolean, errors: array, type?: string, scope?: string, description?: string }
 */
function lintCommitMessage(message) {
  const errors = [];
  
  if (!message || message.trim().length === 0) {
    return { valid: false, errors: ['Commit message cannot be empty'] };
  }

  // Split into lines
  const lines = message.split('\n');
  const firstLine = lines[0];

  // Valid types according to conventional commits
  const validTypes = [
    'feat', 'fix', 'docs', 'style', 'refactor',
    'perf', 'test', 'build', 'ci', 'chore', 'revert'
  ];

  // Regex for conventional commit format: type(scope): description
  const conventionalRegex = /^(\w+)(?:\(([^\)]+)\))?:\s*(.+)$/;
  const match = firstLine.match(conventionalRegex);

  if (!match) {
    errors.push('First line must follow format: type(scope): description');
    errors.push('Example: feat(api): add user authentication');
    return { valid: false, errors };
  }

  const [, type, scope, description] = match;

  // Validate type
  if (!validTypes.includes(type.toLowerCase())) {
    errors.push(`Invalid type "${type}". Valid types: ${validTypes.join(', ')}`);
  }

  // Validate description
  if (description.length === 0) {
    errors.push('Description cannot be empty');
  }

  if (description.length > 100) {
    errors.push(`Description too long (${description.length} chars). Keep it under 100 characters`);
  }

  if (description[0] === description[0].toUpperCase() && description[0] !== description[0].toLowerCase()) {
    errors.push('Description should start with lowercase letter');
  }

  if (description.endsWith('.')) {
    errors.push('Description should not end with a period');
  }

  // Validate first line length
  if (firstLine.length > 100) {
    errors.push(`First line too long (${firstLine.length} chars). Keep it under 100 characters`);
  }

  // Check for blank line after first line if body exists
  if (lines.length > 1 && lines[1] !== '') {
    errors.push('Second line must be blank (separate subject from body)');
  }

  // Validate body line length (if exists)
  if (lines.length > 2) {
    lines.slice(2).forEach((line, idx) => {
      if (line.length > 100) {
        errors.push(`Body line ${idx + 1} too long (${line.length} chars). Keep lines under 100 characters`);
      }
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    type: type.toLowerCase(),
    scope: scope || null,
    description
  };
}

module.exports = { lintCommitMessage };
