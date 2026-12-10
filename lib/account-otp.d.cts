export function openAuth(dir: string): {
  issue(email: string, ip: string, now?: number): string | null;
  consume(email: string, code: string, ip: string, now?: number): boolean;
  close(): void;
};
