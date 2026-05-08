export type Result<T> = { success: true; data: T } | { success: false; error: string };

export interface UserProfile {
  id: string;
  name: string;
}
