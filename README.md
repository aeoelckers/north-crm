# NORTH CRM – MVP

CRM ligero para que Agustín y Pato (North) puedan registrar **empresas**, **oportunidades**, **ideas** y **contactos** ligados a minería, logística e infraestructura modular.

Este repo está pensado como base para:

- Probar el flujo de trabajo de NORTH.
- Tener un lugar donde ver rápidamente el **radar de oportunidades**.
- Luego conectar a una base de datos real (Supabase).

## 🚀 Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- React 18
- Tailwind CSS
- Supabase (a futuro, via `supabase/schema.sql`)

Por ahora los datos vienen de `data/mock.ts` para poder probar la interfaz sin backend.

## 🧩 Funcionalidad incluida

- **Dashboard** con:
  - Cantidad de empresas.
  - Oportunidades activas.
  - Ideas en backlog.
  - Oportunidades por línea de negocio.
  - Últimas oportunidades.

- **Empresas** (`/empresas`):
  - Tabla simple con empresas relevantes detectadas en el chat.

- **Oportunidades** (`/oportunidades`):
  - Vista tipo pipeline (columnas) por estado:
    - Backlog
    - Analizando
    - En conversación
    - Propuesta
    - Piloto
    - Cerrado ganado

- **Ideas** (`/ideas`):
  - Tarjetas con ideas, categoría y potencial.

> Todo está modelado a partir de tu grupo de WhatsApp "North": Sitrans, Ceibo – Lomas Bayas, Fastmodular, NewVanCity, etc.

## 🛠 Cómo usarlo

1. Clona el repo:

   ```bash
   git clone <URL_DE_TU_REPO> north-crm
   cd north-crm
   ```

2. Instala dependencias:

   ```bash
   npm install
   # o
   pnpm install
   # o
   yarn
   ```

3. Ejecuta en desarrollo:

   ```bash
   npm run dev
   ```

4. Abre en el navegador:

   - [http://localhost:3000](http://localhost:3000)

Deberías ver el dashboard de NORTH CRM con datos de ejemplo.

## 🗄 Conectar a Supabase (siguiente paso)

1. Crea un proyecto en Supabase.
2. Ve a la consola SQL y pega el contenido de `supabase/schema.sql`.
3. Crea una tabla API vía `supabase-js` y reemplaza los `mock` del frontend por llamadas reales.

## 📁 Estructura principal

```text
north-crm/
  app/
    empresas/
      page.tsx
    ideas/
      page.tsx
    oportunidades/
      page.tsx
    globals.css
    layout.tsx
    page.tsx
  data/
    mock.ts
  supabase/
    schema.sql
  package.json
  tailwind.config.mjs
  tsconfig.json
  README.md
```

## ✅ Próximos pasos recomendados

- Conectar a Supabase y reemplazar `mock.ts`.
- Agregar formularios para **crear/editar** empresas y oportunidades.
- Agregar autenticación básica.
- Crear una vista de **detalle de oportunidad** con actividades y contactos.

Hecho para que puedas **aprender construyendo** tu propio CRM y, a la vez, usarlo de verdad en tus proyectos NORTH.
