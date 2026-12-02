import type { ReactNode } from "react";
import { root, type BaseProps } from "../internal/base";

export interface CaseProps extends BaseProps {
  children?: ReactNode;
}

/** The candy gradient card: lighter at the top, richer at the bottom, with a shadow in its own colour. */
export function Case({ children, ...base }: CaseProps) {
  return <div {...root("case", base, "bk-cased-lilac")}>{children}</div>;
}
