// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React + Valtio (puro, mutação direta via proxy)
// Data: Janeiro 2026
// Otimizado para: mutação vanilla-like + snapshot otimizado + JSX limpo
// Dependências: npm install valtio
// ──────────────────────────────────────────────────────────────

import { proxy, useSnapshot } from "valtio";
import { ChangeEvent } from "react";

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

// ─── Store Valtio (proxy simples) ─────────────────────────────────
const userStore = proxy({ user: initialUserFromJson });

// ─── Ações (mutação direta, bem curta) ────────────────────────────
const toggleShowTopBar = () => {
  userStore.user.preferences.showTopBar =
    !userStore.user.preferences.showTopBar;
};

const toggleEmailNotification = () => {
  userStore.user.preferences.notifications.email =
    !userStore.user.preferences.notifications.email;
};

const toggleHighContrast = () => {
  userStore.user.preferences.accessibility.highContrast =
    !userStore.user.preferences.accessibility.highContrast;
};

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  const snap = useSnapshot(userStore);

  // Setters inline (mutação direta no proxy)
  const setFirstName = (value: string) => {
    userStore.user.name.firstName = value;
  };

  const setLastName = (value: string) => {
    userStore.user.name.lastName = value;
  };

  const setEmail = (value: string) => {
    userStore.user.email = value;
  };

  const setTheme = (value: User["preferences"]["theme"]) => {
    userStore.user.preferences.theme = value;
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
      <h2>Editar Perfil (React + Valtio)</h2>

      <fieldset>
        <legend>Nome</legend>
        <input
          value={snap.user.name.firstName}
          onChange={handleFirstNameChange}
          placeholder="Primeiro nome"
        />
        <input
          value={snap.user.name.lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Sobrenome"
        />
      </fieldset>

      <div>
        <label>Email: </label>
        <input
          type="email"
          value={snap.user.email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Tema: </label>
        <select
          value={snap.user.preferences.theme}
          onChange={handleThemeChange}
        >
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={snap.user.preferences.showTopBar}
            onChange={toggleShowTopBar}
          />
          Mostrar barra superior
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={snap.user.preferences.notifications.email}
            onChange={toggleEmailNotification}
          />
          Notificações por email
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={snap.user.preferences.accessibility.highContrast}
            onChange={toggleHighContrast}
          />
          Alto contraste
        </label>
      </div>

      <pre>{JSON.stringify(snap.user, null, 2)}</pre>
    </div>
  );
}
