import { useSyncExternalStore } from 'react';
import type { LoginResult, Role } from '../api/types';

export interface Session {
  token: string;
  role: Role;
}

const KEY = 'session';
const ROLES: readonly Role[] = ['admin', 'teacher', 'student'];
const listeners = new Set<() => void>();

function read(): Session | null {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null;
    return value?.token && ROLES.includes(value.role) ? value : null;
  } catch {
    return null;
  }
}

let current = read();

function update(session: Session | null) {
  current = session;
  if (session) localStorage.setItem(KEY, JSON.stringify(session));
  else localStorage.removeItem(KEY);
  listeners.forEach((listener) => listener());
}

export const getSession = () => current;

/** Returns false when the account has none of the roles this app has pages for. */
export function startSession({ token, user }: LoginResult): boolean {
  const role = ROLES.find((item) => user.role.includes(item));
  if (!role) return false;
  update({ token, role });
  return true;
}

export function renewToken(token: string) {
  if (current) update({ ...current, token });
}

export const endSession = () => update(null);

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Logging in or out in another tab applies here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = read();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export const useSession = () => useSyncExternalStore(subscribe, getSession);

export const homeOf = (role: Role) => (role === 'admin' ? '/admin/dashboard' : `/${role}/home`);
