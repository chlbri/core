import { cli } from '#scripts/cli/cli';
import { BIN } from '#scripts/constants';

const context = (): Parameters<typeof cli.printHelp>[0] => ({
  nodes: [],
  visitedNodes: new Set(),
  hotPath: [],
});

describe('#01 => cli command group', () => {
  test('#01 => names the group after BIN', () => expect(cli.name).toBe(BIN));

  test('#02 => exposes the group description', () =>
    expect(cli.description).toBe('Core commands for Bemedev codebase management.'));

  test('#03 => renders the add subcommand in the help', () =>
    expect(cli.printHelp(context())).toContain('add'));

  test('#04 => renders the softInit subcommand in the help', () =>
    expect(cli.printHelp(context())).toContain('softInit'));
});
