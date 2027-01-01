import type { ReactNode } from 'react';
import { APP_NAME } from '../config';

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-5">
      <title>{`${title} | ${APP_NAME}`}</title>
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card space-y-4">
      <h2 className="text-lg font-semibold text-accent">{title}</h2>
      {children}
    </section>
  );
}
