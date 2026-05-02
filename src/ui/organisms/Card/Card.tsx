import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

/* --- Sub-components (named slots) --- */

function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.header} ${className ?? ""}`}>{children}</div>;
}

function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.body} ${className ?? ""}`}>{children}</div>;
}

function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.footer} ${className ?? ""}`}>{children}</div>;
}

/* --- Main Card --- */

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function CardComponent({
  children,
  className,
  ...rest
}: CardProps) {
  return (
    <div className={`${styles.card} ${className ?? ""}`} {...rest}>
      {children}
    </div>
  );
}

export const Card = Object.assign(CardComponent, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});
