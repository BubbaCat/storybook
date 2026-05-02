import { useState } from "react";
import { useTheme } from "./hooks/useTheme";

import {
  Button,
  Input,
  Badge,
  FormField,
  SearchBar,
  Card,
  Modal,
  Header,
} from "./ui";

import "./ui/tokens/tokens.css";

function App() {
  const { theme, toggle } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [emailError, setEmailError] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <Header
        title="UI-Kit Demo"
        actions={
          <>
            <Badge color="success">v1.0</Badge>
            <Button variant="ghost" size="sm" onClick={toggle}>
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </Button>
          </>
        }
      />

      <main
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "var(--space-6)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-8)",
        }}
      >
        {/* Atoms */}
        <section>
          <h2 style={{ color: "var(--color-text)", marginBottom: "var(--space-4)" }}>
            Atoms
          </h2>
          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", alignItems: "center" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
            <Badge color="default">Default</Badge>
            <Badge color="success">Success</Badge>
            <Badge color="danger">Error</Badge>
            <Badge color="warning">Warning</Badge>
            <Badge color="info">Info</Badge>
          </div>
        </section>

        {/* Molecules */}
        <section>
          <h2 style={{ color: "var(--color-text)", marginBottom: "var(--space-4)" }}>
            Molecules
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <FormField label="Name" htmlFor="name" hint="Enter your full name">
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            </FormField>
            <FormField label="Email" htmlFor="email">
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                error={emailError}
                errorMessage="Please enter a valid email"
                onBlur={(e) =>
                  setEmailError(
                    !e.target.value.includes("@") && e.target.value.length > 0
                  )
                }
              />
            </FormField>
            <SearchBar
              placeholder="Search components..."
              onSearch={(v) => console.log("Search:", v)}
            />
          </div>
        </section>

        {/* Organisms */}
        <section>
          <h2 style={{ color: "var(--color-text)", marginBottom: "var(--space-4)" }}>
            Organisms
          </h2>
          <Card>
            <Card.Header>Card Title</Card.Header>
            <Card.Body>
              This is a card organism built from atomic components. The card
              uses named slots for flexible layout.
            </Card.Body>
            <Card.Footer>
              <Button variant="secondary" size="sm">Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
            </Card.Footer>
          </Card>
        </section>
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Action"
      >
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "var(--space-4)" }}>
          This modal uses React Portal, traps focus, and closes on Escape.
          It's an organism composed from atomic building blocks.
        </p>
        <div style={{ display: "flex", gap: "var(--space-2)", justifyContent: "flex-end" }}>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setModalOpen(false)}>
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
