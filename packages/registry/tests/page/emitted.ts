const emitted: Record<string, unknown[]> = {};

/** A listener for a fixture. The test reads the payloads it received with `emitted(name)`. */
export function record(name: string) {
  return (payload?: unknown) => {
    emitted[name] ??= [];
    emitted[name].push(payload);
  };
}

export function getEmitted(name: string) {
  return emitted[name] ?? [];
}

export function clearEmitted() {
  for (const name of Object.keys(emitted)) {
    delete emitted[name];
  }
}
