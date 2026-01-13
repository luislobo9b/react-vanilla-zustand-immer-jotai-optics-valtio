// UserProfileEditor.tsx
// Versão simplificada com Zustand + immer (mutações diretas)
// Tudo em um único arquivo

import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { ChangeEvent } from "react";

// ─── Dados iniciais ───────────────────────────────────────────────
const initialUser = {
  id: "usr_9f3a21c4",
  name: {
    firstName: "João",
    lastName: "Silva",
  },
  email: "joao.silva@example.com",
  birthDate: "1992-08-17",
  status: "active",
  lastAccess: "2026-01-13T18:42:09Z",
  preferences: {
    theme: "dark" as const,
    language: "pt-BR",
    showTopBar: true,
    notifications: {
      email: true,
      push: false,
      sms: false,
    },
    accessibility: {
      highContrast: false,
      fontScale: 1.0,
    },
  },
  admin: {
    isAdmin: true,
    roles: ["admin", "editor"],
    permissions: [
      "users.read",
      "users.write",
      "settings.read",
      "settings.write",
    ],
  },
};

// ─── Tipos ────────────────────────────────────────────────────────
type User = typeof initialUser;

interface UserStore {
  user: User;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setEmail: (value: string) => void;
  setTheme: (value: User["preferences"]["theme"]) => void;
  toggleShowTopBar: () => void;
  toggleEmailNotification: () => void;
  toggleHighContrast: () => void;
}

// ─── Store com immer (mutações diretas) ───────────────────────────
const useUserStore = create<UserStore>()(
  immer((set) => ({
    user: initialUser,

    setFirstName(value) {
      set((state) => {
        state.user.name.firstName = value;
      });
    },

    setLastName(value) {
      set((state) => {
        state.user.name.lastName = value;
      });
    },

    setEmail(value) {
      set((state) => {
        state.user.email = value;
      });
    },

    setTheme(value) {
      set((state) => {
        state.user.preferences.theme = value;
      });
    },

    toggleShowTopBar() {
      set((state) => {
        state.user.preferences.showTopBar = !state.user.preferences.showTopBar;
      });
    },

    toggleEmailNotification() {
      set((state) => {
        state.user.preferences.notifications.email =
          !state.user.preferences.notifications.email;
      });
    },

    toggleHighContrast() {
      set((state) => {
        state.user.preferences.accessibility.highContrast =
          !state.user.preferences.accessibility.highContrast;
      });
    },
  }))
);

// ─── Componente ───────────────────────────────────────────────────
export default function UserProfileEditor() {
  const {
    user,
    setFirstName,
    setLastName,
    setEmail,
    setTheme,
    toggleShowTopBar,
    toggleEmailNotification,
    toggleHighContrast,
  } = useUserStore();

  const handleFirstNameChange = (e: ChangeEvent<HTMLInputElement>) =>
    setFirstName(e.target.value);

  const handleLastNameChange = (e: ChangeEvent<HTMLInputElement>) =>
    setLastName(e.target.value);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) =>
    setTheme(e.target.value as User["preferences"]["theme"]);

  return (
    <div style={{ maxWidth: 480, margin: "2rem auto", padding: "1rem" }}>
      <h2>Editar Perfil</h2>

      <fieldset>
        <legend>Nome</legend>
        <div style={{ display: "flex", gap: "0.8rem" }}>
          <input
            value={user.name.firstName}
            onChange={handleFirstNameChange}
            placeholder="Primeiro nome"
            style={{ flex: 1 }}
          />
          <input
            value={user.name.lastName}
            onChange={handleLastNameChange}
            placeholder="Sobrenome"
            style={{ flex: 1 }}
          />
        </div>
      </fieldset>

      <div style={{ marginTop: "1.2rem" }}>
        <label>Email:</label>
        <input
          type="email"
          value={user.email}
          onChange={handleEmailChange}
          style={{ display: "block", width: "100%", marginTop: "0.4rem" }}
        />
      </div>

      <div style={{ marginTop: "1.2rem" }}>
        <label>Tema:</label>
        <select
          value={user.preferences.theme}
          onChange={handleThemeChange}
          style={{ display: "block", width: "100%", marginTop: "0.4rem" }}
        >
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.8rem",
        }}
      >
        <label>
          <input
            type="checkbox"
            checked={user.preferences.showTopBar}
            onChange={toggleShowTopBar}
          />
          Mostrar barra superior
        </label>

        <label>
          <input
            type="checkbox"
            checked={user.preferences.notifications.email}
            onChange={toggleEmailNotification}
          />
          Notificações por email
        </label>

        <label>
          <input
            type="checkbox"
            checked={user.preferences.accessibility.highContrast}
            onChange={toggleHighContrast}
          />
          Alto contraste
        </label>
      </div>

      <details style={{ marginTop: "2rem" }}>
        <summary>Estado atual (debug)</summary>
        <pre
          style={{
            fontSize: "0.9rem",
            background: "#f8f9fa",
            padding: "1rem",
            borderRadius: 6,
          }}
        >
          {JSON.stringify(user, null, 2)}
        </pre>
      </details>
    </div>
  );
}
