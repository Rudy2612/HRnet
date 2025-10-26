
# hr-select

Un composant React simple et personnalisable pour gérer des listes déroulantes avec style.  

---

## Installation

Installez le paquet via **npm** :

```bash
npm install hr-select
```

ou avec **yarn** :

```bash
yarn add hr-select
```

---

## Utilisation

Importez et utilisez le composant dans votre projet :

```jsx
import React, { useState } from "react";
import Select from "hr-select";

export default function App() {
  const [form, setForm] = useState({ country: "" });

  const handleChange = (id, value) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div>
      <Select
        id="country"
        label="Choisissez un pays"
        value={form.country}
        onChange={handleChange}
        fullWidth
        options={[
          { value: "fr", label: "France" },
          { value: "es", label: "Espagne" },
          { value: "it", label: "Italie" },
          { value: "de", label: "Allemagne" },
        ]}
      />
    </div>
  );
}
```

---

## Props

| Nom         | Type       | Requis | Valeur par défaut | Description |
|-------------|------------|--------|------------------|-------------|
| `id`        | `string`   | ✅     | -                | Identifiant unique pour le champ |
| `label`     | `string`   | ✅     | -                | Libellé affiché au-dessus du select |
| `value`     | `string`   | ❌     | `""`             | Valeur sélectionnée |
| `options`   | `array`    | ✅     | -                | Liste des options `{ value, label }` |
| `onChange`  | `function` | ✅     | -                | Callback `(id, value)` déclenché au changement |
| `fullWidth` | `boolean`  | ❌     | `false`          | Étend le select sur toute la largeur disponible |

