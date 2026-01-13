// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React + Zustand (puro, sem Immer, sem middleware)
// Data: Janeiro 2026
// Otimizado para: estado global + selectors + JSX limpo
// Dependências: npm install zustand
// ──────────────────────────────────────────────────────────────

import { create } from "zustand";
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

type UserStore = {
  user: User;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setEmail: (value: string) => void;
  setTheme: (value: User["preferences"]["theme"]) => void;
  toggleShowTopBar: () => void;
  toggleEmailNotification: () => void;
  toggleHighContrast: () => void;
};

// ─── Store Zustand (puro, sem immer) ─────────────────────────────
const useUserStore = create<UserStore>((set) => ({
  user: initialUserFromJson,

  setFirstName: (value) =>
    set((state) => ({
      user: {
        ...state.user,
        name: { ...state.user.name, firstName: value },
      },
    })),

  setLastName: (value) =>
    set((state) => ({
      user: {
        ...state.user,
        name: { ...state.user.name, lastName: value },
      },
    })),

  setEmail: (value) =>
    set((state) => ({
      user: { ...state.user, email: value },
    })),

  setTheme: (value) =>
    set((state) => ({
      user: {
        ...state.user,
        preferences: { ...state.user.preferences, theme: value },
      },
    })),

  toggleShowTopBar: () =>
    set((state) => ({
      user: {
        ...state.user,
        preferences: {
          ...state.user.preferences,
          showTopBar: !state.user.preferences.showTopBar,
        },
      },
    })),

  toggleEmailNotification: () =>
    set((state) => ({
      user: {
        ...state.user,
        preferences: {
          ...state.user.preferences,
          notifications: {
            ...state.user.preferences.notifications,
            email: !state.user.preferences.notifications.email,
          },
        },
      },
    })),

  toggleHighContrast: () =>
    set((state) => ({
      user: {
        ...state.user,
        preferences: {
          ...state.user.preferences,
          accessibility: {
            ...state.user.preferences.accessibility,
            highContrast: !state.user.preferences.accessibility.highContrast,
          },
        },
      },
    })),
}));

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  // Seletores otimizados (só re-renderiza se o user mudar)
  const user = useUserStore((state) => state.user);

  // Ações extraídas diretamente do store
  const {
    setFirstName,
    setLastName,
    setEmail,
    setTheme,
    toggleShowTopBar,
    toggleEmailNotification,
    toggleHighContrast,
  } = useUserStore();

  // Handlers para eventos de input
  const handleFirstNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
  };

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as User["preferences"]["theme"]);
  };

  return (
    <div>
      <h2>Editar Perfil (React + Zustand puro)</h2>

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
