// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React vanilla (useState puro, sem Immer, sem libs externas)
// Data: Janeiro 2026
// Otimizado para: JSX limpo + funções nomeadas + re-renders naturais
// ──────────────────────────────────────────────────────────────

import { useState, ChangeEvent } from "react";

// ─── JSON original fornecido pelo usuário (repetido exatamente) ───
const initialUserFromJson = {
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
    theme: "dark",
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

// ─── Tipos inferidos do JSON ──────────────────────────────────────
type User = typeof initialUserFromJson;

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  const [user, setUser] = useState<User>(initialUserFromJson);

  // Setters memoizáveis (evita recriação desnecessária)
  const setFirstName = (value: string) => {
    setUser((prev) => ({
      ...prev,
      name: { ...prev.name, firstName: value },
    }));
  };

  const setLastName = (value: string) => {
    setUser((prev) => ({
      ...prev,
      name: { ...prev.name, lastName: value },
    }));
  };

  const setEmail = (value: string) => {
    setUser((prev) => ({ ...prev, email: value }));
  };

  const setTheme = (value: User["preferences"]["theme"]) => {
    setUser((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, theme: value },
    }));
  };

  const toggleShowTopBar = () => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        showTopBar: !prev.preferences.showTopBar,
      },
    }));
  };

  const toggleEmailNotification = () => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          email: !prev.preferences.notifications.email,
        },
      },
    }));
  };

  const toggleHighContrast = () => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        accessibility: {
          ...prev.preferences.accessibility,
          highContrast: !prev.preferences.accessibility.highContrast,
        },
      },
    }));
  };

  // Handlers para eventos de input
  const handleFirstNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
  };

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as User["preferences"]["theme"]);
  };

  return (
    <div>
      <h2>Editar Perfil (useState puro)</h2>

      <fieldset>
        <legend>Nome</legend>
        <input
          value={user.name.firstName}
          onChange={handleFirstNameChange}
          placeholder="Primeiro nome"
        />
        <input
          value={user.name.lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Sobrenome"
        />
      </fieldset>

      <div>
        <label>Email: </label>
        <input
          type="email"
          value={user.email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Tema: </label>
        <select value={user.preferences.theme} onChange={handleThemeChange}>
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={user.preferences.showTopBar}
            onChange={toggleShowTopBar}
          />
          Mostrar barra superior
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={user.preferences.notifications.email}
            onChange={toggleEmailNotification}
          />
          Notificações por email
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={user.preferences.accessibility.highContrast}
            onChange={toggleHighContrast}
          />
          Alto contraste
        </label>
      </div>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
