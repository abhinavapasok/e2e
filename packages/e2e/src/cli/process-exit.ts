export function refuseProcessExit(forced: AbortSignal): () => void {
  const exit = process.exit.bind(process);
  process.exit = (code) => {
    if (forced.aborted) exit(code);
    throw new Error(`process.exit(${code ?? ''}) was called before the run ended; a file the run imports must not exit the process`);
  };
  return () => {
    process.exit = (code) => exit(process.exitCode || code);
  };
}
