import { forwardRef, type InputHTMLAttributes } from "react";
import type { Size } from "../../tokens/types";
import styles from "./Input.module.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  size?: Size;
  error?: boolean;
  errorMessage?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ size = "md", error, errorMessage, className, id, ...rest }, ref) => {
    const inputId = id;
    const errorId = inputId ? `${inputId}-error` : undefined;

    const classNames = [
      styles.input,
      styles[size],
      error ? styles.error : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={styles.wrapper}>
        <input
          ref={ref}
          id={inputId}
          className={classNames}
          aria-invalid={error || undefined}
          aria-describedby={error && errorId ? errorId : undefined}
          {...rest}
        />
        {error && errorMessage && (
          <span id={errorId} className={styles.errorMessage} role="alert">
            {errorMessage}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
