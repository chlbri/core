import { add as command } from '#scripts/cli/add';
import { add as handler } from '#scripts/functions/add';

describe('#01 => add command', () => {
  test('#01 => is named "add"', () => expect(command.name).toBe('add'));

  test('#02 => exposes its description', () =>
    expect(command.description).toBe('Add files to the codebase analysis'));

  test('#03 => forwards to the add function', () =>
    expect(command.handler).toBe(handler));

  test('#04 => documents the files rest positionals', () =>
    expect(command.helpTopics()[0]).toEqual({
      category: 'arguments',
      usage: '[...files]',
      defaults: [],
      description: 'Files to add to the codebase analysis',
    }));
});
