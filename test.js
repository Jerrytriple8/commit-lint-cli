const { lintCommitMessage } = require('./index.js');

console.log('Running commit message linter tests...\n');

let passed = 0;
let failed = 0;

function test(name, message, shouldBeValid) {
  const result = lintCommitMessage(message);
  const success = result.valid === shouldBeValid;
  
  if (success) {
    console.log(`✓ ${name}`);
    passed++;
  } else {
    console.log(`✗ ${name}`);
    console.log(`  Expected valid=${shouldBeValid}, got valid=${result.valid}`);
    if (result.errors.length > 0) {
      console.log(`  Errors: ${result.errors.join(', ')}`);
    }
    failed++;
  }
}

// Valid commits
test('Valid feat commit', 'feat: add user authentication', true);
test('Valid fix with scope', 'fix(api): resolve null pointer exception', true);
test('Valid docs commit', 'docs: update README', true);
test('Valid refactor', 'refactor(core): simplify error handling', true);
test('Valid commit with body', 'feat: add feature\n\nThis is the body', true);

// Invalid commits
test('Empty message', '', false);
test('Missing colon', 'feat add feature', false);
test('Invalid type', 'feature: add something', false);
test('Missing description', 'feat:', false);
test('Uppercase description', 'feat: Add feature', false);
test('Period at end', 'feat: add feature.', false);
test('Too long description', 'feat: ' + 'a'.repeat(100), false);
test('Missing blank line before body', 'feat: add feature\nBody without blank line', false);

console.log(`\n${passed} passed, ${failed} failed`);

if (failed > 0) {
  process.exit(1);
}
