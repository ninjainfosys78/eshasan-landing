import type { ReactNode } from "react";

/** Light opening with the title on the left and a decorative piece on the right. */
export default function PageHead({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <header className="pg-head">
      <div className="lp-wrap">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
      </div>
    </header>
  );
}
