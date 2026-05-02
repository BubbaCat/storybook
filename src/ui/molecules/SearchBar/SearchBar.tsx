import { useState, type FormEvent } from "react";
import { Input } from "../../atoms/Input";
import { Button } from "../../atoms/Button";
import styles from "./SearchBar.module.css";

export interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
  buttonText?: string
}

export function SearchBar({
  placeholder = "Search...",
  buttonText = "Search",
  onSearch,
}: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className={styles.bar} onSubmit={handleSubmit} role="search">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <Button type="submit" variant="primary" size="md">
        {buttonText}
      </Button>
    </form>
  );
}
