import { lift as command } from '#scripts/cli/lift';
import { lift as handler } from '#scripts/functions/lift';

describe('#01 => lift command', () => {
  test('#01 => is named "lift"', () => expect(command.name).toBe('lift'));

  test('#02 => exposes its description', () =>
    expect(command.description).toBe('Lift all files from the codebase analysis'));

  test('#03 => forwards to the lift function', () =>
    expect(command.handler).toBe(handler));

  test('#04 => documents the exceptions rest positionals', () =>
    expect(command.helpTopics()[0]).toEqual({
      category: 'arguments',
      usage: '[...exceptions]',
      defaults: [],
      description: 'Files to exclude from the codebase analysis',
    }));
});
