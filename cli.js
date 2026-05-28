#!/usr/bin/env node

const fs = require('fs');
const { lintCommitMessage } = require('./index.js');

const args = process.argv.slice(2);

function showHelp() {
  console.log(`
Commit Lint CLI - Validate git commit messages

Usage:
  commitlint <message>              Lint a commit message string
  commitlint -f <file>              Lint commit message from file
  commitlint --last                 Lint the last git commit message
  commitlint --help                 Show this help message

Examples:
  commitlint "feat: add new feature"
  commitlint -f .git/COMMIT_EDITMSG
  commitlint --last

Conventional Commit Format:
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]

Valid types:
  feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert

Exit codes:
  0 - Commit message is valid
  1 - Commit message is invalid
  2 - Invalid arguments or file not found
`);
}

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  showHelp();
  process.exit(0);
}

let message = '';

// Handle --last flag
if (args[0] === '--last') {
  const { execSync } = require('child_process');
  try {
    message = execSync('git log -1 --pretty=%B', { encoding: 'utf8' }).trim();
  } catch (err) {
    console.error('Error: Could not read last commit. Are you in a git repository?');
    process.exit(2);
  }
}
// Handle -f flag
else if (args[0] === '-f' || args[0] === '--file') {
  if (args.length < 2) {
    console.error('Error: File path required with -f flag');
    process.exit(2);
  }
  const filePath = args[1];
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found: ${filePath}`);
    process.exit(2);
  }
  message = fs.readFileSync(filePath, 'utf8').trim();
}
// Direct message
else {
  message = args.join(' ');
}

// Lint the message
const result = lintCommitMessage(message);

console.log(`\nCommit message:\n${message}\n`);

if (result.valid) {
  console.log('✓ Valid commit message');
  console.log(`  Type: ${result.type}`);
  if (result.scope) console.log(`  Scope: ${result.scope}`);
  console.log(`  Description: ${result.description}`);
  process.exit(0);
} else {
  console.error('✗ Invalid commit message\n');
  result.errors.forEach((err, idx) => {
    console.error(`Error ${idx + 1}: ${err}`);
  });
  console.error('\nSee --help for format guidelines');
  process.exit(1);
}
