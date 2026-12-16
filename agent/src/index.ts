#!/usr/bin/env node

import { createSessionCode } from './code';
import { config } from './config';
import { error as logError, printcode } from './logger';
import { resizePTY, spawnPTY } from './pty';
import { version } from '../package.json';

function startLocalTerminal(): void {
  const input = process.stdin;
  const output = process.stdout;
  if (!input.isTTY || !output.isTTY) {
    throw new Error('Open an interactive terminal to run this command.');
  }

  const terminal = spawnPTY();
  const wasRaw = input.isRaw;
  const write = (data: string) => terminal.write(data);
  const resize = () => resizePTY(terminal, output.columns || 80, output.rows || 24, config.MAX_COLS, config.MAX_ROWS);

  terminal.onData((data) => output.write(data));
  terminal.onExit(({ exitCode }) => {
    input.off('data', write);
    output.off('resize', resize);
    input.setRawMode(wasRaw);
    input.pause();
    input.unref();
    output.write('', () => process.exit(exitCode));
  });

  input.setEncoding('utf8');
  input.setRawMode(true);
  input.on('data', write);
  output.on('resize', resize);
  resize();
  input.resume();
}

const help = [
  'Usage: aether [command]',
  '',
  '  local         Open a local pseudo-terminal (default)',
  '  code          Generate a six-digit session code',
  '  help, -h      Show help',
  '  version, -v   Show the agent version',
].join('\n');

try {
  const [command = 'local', ...extra] = process.argv.slice(2);

  if (extra.length > 0) {
    throw new Error('Expected one command. Run aether --help for usage.');
  }

  switch (command) {
    case 'local':
      startLocalTerminal();
      break;
    case 'code':
      printcode(createSessionCode());
      break;
    case 'help':
    case '-h':
    case '--help':
      console.log(help);
      break;
    case 'version':
    case '-v':
    case '--version':
      console.log(version);
      break;
    default:
      throw new Error('Unknown command. Run aether --help for usage.');
  }
} catch (error) {
  logError(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
