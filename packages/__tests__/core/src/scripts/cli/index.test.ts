const originalArgv = [...process.argv];

let exitCalls: unknown[][] = [];
let logCalls: unknown[][] = [];

describe('#01 => cli bin entry', () => {
  test('#01 => loads the entry and runs the help command', async () => {
    process.argv = [process.execPath, 'bemedev', '--help'];
    const exit = vi.spyOn(process, 'exit').mockReturnValue(undefined as never);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      await import('#scripts/cli');
      await vi.waitFor(() => expect(exit).toHaveBeenCalled());
      exitCalls = exit.mock.calls;
      logCalls = log.mock.calls;
    } finally {
      process.argv = originalArgv;
      vi.restoreAllMocks();
    }
  });

  test('#02 => exits with the help exit code', () =>
    expect(exitCalls).toEqual([[0]]));

  test('#03 => prints the help output', () =>
    expect(logCalls.length).toBeGreaterThan(0));
});
