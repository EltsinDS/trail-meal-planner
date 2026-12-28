export function newLineId(prefix = "p") {
  // crypto.randomUUID доступен в современных браузерах и в Node.
  const uuid =
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random()}`;
  return `${prefix}_${uuid}`;
}

