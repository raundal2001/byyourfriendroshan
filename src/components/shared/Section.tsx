import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  bare = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative w-full ${bare ? "" : "py-28 sm:py-36"} ${className}`}
    >
      <div className={bare ? "" : "mx-auto max-w-6xl px-6"}>{children}</div>
    </section>
  );
}
