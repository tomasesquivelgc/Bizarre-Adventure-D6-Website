import type { ReactNode } from "react";

export const B = ({ children }: { children: ReactNode }) => (
  <span className="font-bold">{children}</span>
);

export const I = ({ children }: { children: ReactNode }) => (
  <span className="italic">{children}</span>
);

export const U = ({ children }: { children: ReactNode }) => (
  <span className="underline">{children}</span>
);

export const BI = ({ children }: { children: ReactNode }) => (
  <span className="font-bold italic">{children}</span>
);

export const IU = ({ children }: { children: ReactNode }) => (
  <span className="italic underline">{children}</span>
);

export const BU = ({ children }: { children: ReactNode }) => (
  <span className="font-bold underline">{children}</span>
);

export const BIU = ({ children }: { children: ReactNode }) => (
  <span className="font-bold italic underline">{children}</span>
);

export const BlueLink = ({ children }: { children: ReactNode }) => (
  <span className="text-link-blue underline italic">{children}</span>
);
