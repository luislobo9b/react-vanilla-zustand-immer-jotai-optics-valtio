// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React + Zustand + optics-ts (sem Immer, sem middleware extra)
// Data: Janeiro 2026
// Otimizado para: type-safe paths composable + estado global + JSX limpo
// Dependências: npm install zustand optics-ts @prncss-xyz/zustand-optics
// ──────────────────────────────────────────────────────────────

import { create } from "zustand";
import { withOptics } from "@prncss-xyz/zustand-optics";
import * as O from "optics-ts/standalone";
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

type StoreState = { user: User };

// ─── Store Zustand + optics integration ───────────────────────────
const useUserStore = withOptics(
  create<StoreState>(() => ({ user: initialUserFromJson }))
);

// ─── Optics reutilizáveis (composição type-safe) ──────────────────
const userO = O.optic<StoreState>().prop("user");

export const firstNameO = userO.prop("name").prop("firstName");
export const lastNameO = userO.prop("name").prop("lastName");
export const emailO = userO.prop("email");

export const themeO = userO.prop("preferences").prop("theme");
export const showTopBarO = userO.prop("preferences").prop("showTopBar");
export const emailNotifO = userO
  .prop("preferences")
  .prop("notifications")
  .prop("email");
export const highContrastO = userO
  .prop("preferences")
  .prop("accessibility")
  .prop("highContrast");

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  // .rw(optic) retorna [valor, setter]
  const [firstName, setFirstName] = useUserStore.rw(firstNameO);
  const [lastName, setLastName] = useUserStore.rw(lastNameO);
  const [email, setEmail] = useUserStore.rw(emailO);

  const [theme, setTheme] = useUserStore.rw(themeO);
  const [showTopBar, setShowTopBar] = useUserStore.rw(showTopBarO);
  const [emailNotif, setEmailNotif] = useUserStore.rw(emailNotifO);
  const [highContrast, setHighContrast] = useUserStore.rw(highContrastO);

  // Handlers para inputs (setters aceitam valor direto ou função prev => novo)
  const handleFirstNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
  };

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as typeof theme);
  };

  return (
    <div>
      <h2>Editar Perfil (React + Zustand + optics-ts)</h2>

      <fieldset>
        <legend>Nome</legend>
        <input
          value={firstName}
          onChange={handleFirstNameChange}
          placeholder="Primeiro nome"
        />
        <input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Sobrenome"
        />
      </fieldset>

      <div>
        <label>Email: </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Tema: </label>
        <select value={theme} onChange={handleThemeChange}>
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={showTopBar}
            onChange={() => setShowTopBar(!showTopBar)}
          />
          Mostrar barra superior
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={emailNotif}
            onChange={() => setEmailNotif(!emailNotif)}
          />
          Notificações por email
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={highContrast}
            onChange={() => setHighContrast(!highContrast)}
          />
          Alto contraste
        </label>
      </div>

      <pre>{JSON.stringify(useUserStore.getState().user, null, 2)}</pre>
    </div>
  );
}
