import { remove as command } from '#scripts/cli/remove';
import { remove as handler } from '#scripts/functions/remove';

describe('#01 => remove command', () => {
  test('#01 => is named "remove"', () => expect(command.name).toBe('remove'));

  test('#02 => exposes its description', () =>
    expect(command.description).toBe('Remove files from the codebase analysis'));

  test('#03 => forwards to the remove function', () =>
    expect(command.handler).toBe(handler));

  test('#04 => documents the files rest positionals', () =>
    expect(command.helpTopics()[0]).toEqual({
      category: 'arguments',
      usage: '[...files]',
      defaults: [],
      description: 'Files to remove to the codebase analysis',
    }));
});
