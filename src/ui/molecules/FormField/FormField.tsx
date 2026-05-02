import type { LabelHTMLAttributes, ReactNode } from "react";
import styles from "./FormField.module.css";

export interface FormFieldProps {
  label: string;
  labelProps?: LabelHTMLAttributes<HTMLLabelElement>;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({
  label,
  labelProps,
  htmlFor,
  hint,
  children,
}: FormFieldProps) {
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined;

  return (
    <div className={styles.field}>
      <label
        {...labelProps}
        htmlFor={htmlFor}
        className={styles.label}
      >
        {label}
      </label>
      {children}
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
