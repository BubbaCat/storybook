import type { HTMLAttributes, ReactNode } from "react";
import type { BadgeColor, Size } from "../../tokens/types";
import styles from "./Badge.module.css";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: BadgeColor;
  size?: Size;
  children: ReactNode;
}

export function Badge({
  color = "default",
  size = "sm",
  children,
  className,
  ...rest
}: BadgeProps) {
  const classNames = [
    styles.badge,
    styles[color],
    styles[size],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classNames} {...rest}>
      {children}
    </span>
  );
}
