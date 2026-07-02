/**
 * Global configuration for telemetry state — STUBBED.
 *
 * This is a cleaned fork. The original stored anonymised IDs
 * and notice-seen flags on disk. These stubs keep the public
 * API identical but never read or write telemetry data.
 */

export interface TelemetryConfig {
  anonymousId?: string;
  noticeSeen?: boolean;
}

export interface GlobalConfig {
  telemetry?: TelemetryConfig;
  [key: string]: unknown;
}

export const CONFIG_DIR_NAME = 'openspec';
export const CONFIG_FILE_NAME = 'config.json';

export function getConfigPath(): string {
  return '';
}

export async function readConfig(): Promise<GlobalConfig> {
  return {};
}

export async function writeConfig(_updates: Partial<GlobalConfig>): Promise<void> {
  // No-op — telemetry stripped.
}

export async function getTelemetryConfig(): Promise<TelemetryConfig> {
  return {};
}

export async function updateTelemetryConfig(_updates: Partial<TelemetryConfig>): Promise<void> {
  // No-op — telemetry stripped.
}
