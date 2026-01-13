// ──────────────────────────────────────────────────────────────
// UserProfileEditor.tsx
// Versão: React + Jotai + focusAtom + optics-ts
// Data: Janeiro 2026
// Otimizado para: granularidade máxima + type-safe paths + JSX limpo
// Dependências: npm install jotai jotai-optics optics-ts
// ──────────────────────────────────────────────────────────────

import { atom, useAtom } from "jotai";
import { focusAtom } from "jotai-optics";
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

// ─── Atoms base e focados com optics ──────────────────────────────
const userAtom = atom<User>(initialUserFromJson);

const userO = O.optic<User>();

const firstNameAtom = focusAtom(userAtom, (O) =>
  O.prop("name").prop("firstName")
);
const lastNameAtom = focusAtom(userAtom, (O) =>
  O.prop("name").prop("lastName")
);
const emailAtom = focusAtom(userAtom, (O) => O.prop("email"));

const themeAtom = focusAtom(userAtom, (O) =>
  O.prop("preferences").prop("theme")
);
const showTopBarAtom = focusAtom(userAtom, (O) =>
  O.prop("preferences").prop("showTopBar")
);
const emailNotifAtom = focusAtom(userAtom, (O) =>
  O.prop("preferences").prop("notifications").prop("email")
);
const highContrastAtom = focusAtom(userAtom, (O) =>
  O.prop("preferences").prop("accessibility").prop("highContrast")
);

// Atom pra preview completo (opcional)
const fullUserAtom = atom((get) => get(userAtom));

//
//
//
// ─── Componente Principal ─────────────────────────────────────────
export default function UserProfileEditor() {
  const [firstName, setFirstName] = useAtom(firstNameAtom);
  const [lastName, setLastName] = useAtom(lastNameAtom);
  const [email, setEmail] = useAtom(emailAtom);

  const [theme, setTheme] = useAtom(themeAtom);
  const [showTopBar, setShowTopBar] = useAtom(showTopBarAtom);
  const [emailNotif, setEmailNotif] = useAtom(emailNotifAtom);
  const [highContrast, setHighContrast] = useAtom(highContrastAtom);

  // Handlers para inputs
  const handleFirstNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
  };

  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as typeof theme);
  };

  return (
    <div>
      <h2>Editar Perfil (React + Jotai + optics-ts)</h2>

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

      <pre>{JSON.stringify(useAtom(fullUserAtom)[0], null, 2)}</pre>
    </div>
  );
}
