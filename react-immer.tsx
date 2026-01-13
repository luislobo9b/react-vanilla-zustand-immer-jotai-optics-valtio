// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React + use-immer (useImmer hook local, sem Zustand)
// Data: Janeiro 2026
// Otimizado para: mutação direta no draft + JSX limpo + re-renders naturais
// Dependências: npm install use-immer
// ──────────────────────────────────────────────────────────────

import { useImmer } from "use-immer";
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

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  const [user, updateUser] = useImmer<User>(initialUserFromJson);

  // Setters usando draft mutável (sem spreads!)
  const setFirstName = (value: string) => {
    updateUser((draft) => {
      draft.name.firstName = value;
    });
  };

  const setLastName = (value: string) => {
    updateUser((draft) => {
      draft.name.lastName = value;
    });
  };

  const setEmail = (value: string) => {
    updateUser((draft) => {
      draft.email = value;
    });
  };

  const setTheme = (value: User["preferences"]["theme"]) => {
    updateUser((draft) => {
      draft.preferences.theme = value;
    });
  };

  const toggleShowTopBar = () => {
    updateUser((draft) => {
      draft.preferences.showTopBar = !draft.preferences.showTopBar;
    });
  };

  const toggleEmailNotification = () => {
    updateUser((draft) => {
      draft.preferences.notifications.email =
        !draft.preferences.notifications.email;
    });
  };

  const toggleHighContrast = () => {
    updateUser((draft) => {
      draft.preferences.accessibility.highContrast =
        !draft.preferences.accessibility.highContrast;
    });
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
      <h2>Editar Perfil (React + use-immer)</h2>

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
