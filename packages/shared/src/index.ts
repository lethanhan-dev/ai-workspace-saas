export enum PlanType {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
}

export enum AiProvider {
  GEMINI = 'GEMINI',
  DEEPSEEK = 'DEEPSEEK',
  ANTHROPIC = 'ANTHROPIC',
}

export type DatabaseStatus = 'connected' | 'disconnected';

export interface HealthCheckResponse {
  status: 'ok' | 'degraded';
  database: DatabaseStatus;
  timestamp: string;
}
