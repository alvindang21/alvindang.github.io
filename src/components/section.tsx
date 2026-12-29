import type { ReactNode } from "react";

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="heading mb-7">{title}</h2>
      {children}
    </section>
  );
}
