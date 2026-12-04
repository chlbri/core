import { softInit as command } from '#scripts/cli/softInit';
import { DEFAULT_ROOT } from '#scripts/constants';
import { softInit as handler } from '#scripts/functions/softInit';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('#01 => softInit command', () => {
  test('#01 => is named "softInit"', () => expect(command.name).toBe('softInit'));

  test('#02 => exposes its description', () =>
    expect(command.description).toBe('Initialize the codebase analysis'));

  test('#03 => forwards to the softInit function', () =>
    expect(command.handler).toBe(handler));

  test('#04 => documents the root option usage', () =>
    expect(command.helpTopics()[0].usage).toBe('--root, -r <str>'));

  test('#05 => documents the root option description', () =>
    expect(command.helpTopics()[0].description).toBe(
      'Root directory to store the analysis files',
    ));

  test('#06 => reads the BEMEDEV_ROOT environment variable', () => {
    vi.stubEnv('BEMEDEV_ROOT', 'from-env');
    expect(command.helpTopics()[0].defaults[0]).toContain('env: BEMEDEV_ROOT');
  });

  test('#07 => defaults to the DEFAULT_ROOT folder', async () => {
    vi.stubEnv('BEMEDEV_ROOT', undefined);
    const result = await command.parse({
      nodes: [],
      visitedNodes: new Set(),
      hotPath: [],
    });
    expect(result).toEqual({ _tag: 'ok', value: { root: DEFAULT_ROOT } });
  });
});
