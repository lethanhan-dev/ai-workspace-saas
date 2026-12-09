import type { HealthCheckResponse } from '@ai-workspace/shared';

export interface HealthFetchResult {
  data: HealthCheckResponse | null;
  error: string | null;
  apiUrl: string;
}

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
}

export async function fetchHealth(): Promise<HealthFetchResult> {
  const apiUrl = getApiBaseUrl();

  try {
    const response = await fetch(`${apiUrl}/health`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        data: null,
        error: `Backend responded with HTTP ${response.status}`,
        apiUrl,
      };
    }

    const data = (await response.json()) as HealthCheckResponse;
    return { data, error: null, apiUrl };
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach backend API';
    return { data: null, error: message, apiUrl };
  }
}
