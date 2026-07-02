/**
 * Telemetry module — TELEMETRY PERMANENTLY DISABLED.
 *
 * This is a cleaned fork with all analytics removed.
 * Original used PostHog; this stub keeps the public API
 * identical so nothing breaks, but no data is ever sent.
 */

/** Always returns false — telemetry is permanently off. */
export function isTelemetryEnabled(): boolean {
  return false;
}

/** No-op stub — no anonymous ID is ever created. */
export async function getOrCreateAnonymousId(): Promise<string> {
  return '00000000-0000-0000-0000-000000000000';
}

/** No-op stub — no commands are ever tracked. */
export async function trackCommand(_commandName: string, _version: string): Promise<void> {
  // Telemetry stripped — nothing to do.
}

/** No-op stub — no notice is ever shown. */
export async function maybeShowTelemetryNotice(): Promise<void> {
  // Telemetry stripped — nothing to do.
}

/** No-op stub — no PostHog client to shut down. */
export async function shutdown(): Promise<void> {
  // Telemetry stripped — nothing to do.
}
