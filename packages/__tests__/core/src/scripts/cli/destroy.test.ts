import { destroy as command } from '#scripts/cli/destroy';
import { destroy as handler } from '#scripts/functions/destroy';

describe('#01 => destroy command', () => {
  test('#01 => is named "destroy"', () => expect(command.name).toBe('destroy'));

  test('#02 => exposes its description', () =>
    expect(command.description).toBe(
      'Remove the codebase analysis and all config files',
    ));

  test('#03 => forwards to the destroy function', () =>
    expect(command.handler).toBe(handler));

  test('#04 => only documents the help flag', () =>
    expect(command.helpTopics()).toHaveLength(1));

  test('#05 => documents the help flag usage', () =>
    expect(command.helpTopics()[0].usage).toBe('--help, -h'));
});
