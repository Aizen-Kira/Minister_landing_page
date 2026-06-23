export function logEvent(event: string, data: Record<string, unknown>) {
  console.info(JSON.stringify({ event, timestamp: new Date().toISOString(), ...data }));
}
