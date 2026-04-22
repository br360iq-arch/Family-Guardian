type LogEvent =
  | 'APP_STARTED'
  | 'NAVIGATION_LOADED'
  | 'DEVICE_CONNECTED'
  | 'DEVICE_DISCONNECTED'
  | 'LOCATION_UPDATED'
  | 'ALERT_TRIGGERED'
  | 'USER_LOGGED_IN'
  | 'USER_LOGGED_OUT'
  | 'PAIRING_INITIATED'
  | 'PAIRING_SUCCESS'
  | 'PAIRING_FAILED'
  | 'SOS_TRIGGERED'
  | 'SERVICE_ERROR'
  | 'SCREEN_TIME_UPDATED';

interface LogEntry {
  event: LogEvent;
  timestamp: string;
  data?: Record<string, unknown>;
}

class Logger {
  private logs: LogEntry[] = [];

  log(event: LogEvent, data?: Record<string, unknown>): void {
    const entry: LogEntry = {
      event,
      timestamp: new Date().toISOString(),
      data,
    };
    this.logs.push(entry);
    const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
    console.log(`[GuardianAI] [${entry.timestamp}] ${event}${dataStr}`);
  }

  error(event: LogEvent, error: unknown): void {
    const message = error instanceof Error ? error.message : String(error);
    this.log('SERVICE_ERROR', { originalEvent: event, error: message });
    console.error(`[GuardianAI] ERROR in ${event}:`, message);
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}

export const logger = new Logger();
