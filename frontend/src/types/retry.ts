
// Retry configuration
export interface RetryConfig {
  attempts: number;
  delayMs: number;
  backoff: number;
}
