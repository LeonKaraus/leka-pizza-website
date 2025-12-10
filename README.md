# 🍕 Leka Pizza - Food & Pizza Website

Ein modernes, performantes Food-Blog Projekt gebaut mit **Astro 4.x**, fokussiert auf authentische italienische Pizza-Rezepte.

## 📋 Features (Phase 1)

### ✅ Aktuell implementiert

- **Content Collections**: Markdown-basierte Rezeptverwaltung mit TypeScript-Schema
- **Rezept-System**: Übersichtsseite mit Grid-Layout und dynamische Detail-Seiten
- **Responsive Design**: Mobile-First Ansatz mit modernem CSS und SCSS
- **Social Media Embeds**: Instagram und TikTok Integration
- **SEO-optimiert**: Meta-Tags, Open Graph, Schema.org ready
- **Performance**: Optimierte Bilder mit Astro's Image Component
- **Accessibility**: WCAG-konform mit Keyboard-Navigation und ARIA-Labels

### 🚧 Geplant (Phase 2)

- **Rating-System**: Supabase-Integration für Rezept-Bewertungen
- **Datenbank**: PostgreSQL via Supabase

### 🔮 Future (Phase 3)

- **Authentifizierung**: Google OAuth via Supabase
- **Kommentare**: Interaktive Kommentar-Funktion
- **User-Profile**: Favoriten und gespeicherte Rezepte

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installiert
- npm oder pnpm

### Installation

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev

# Build für Production
npm run build

# Preview des Production Builds
npm run preview
```

Die Website läuft dann auf `http://localhost:4321`

## 📁 Projektstruktur

```
leka-pizza-website/
├── src/
│   ├── components/          # Wiederverwendbare UI-Komponenten
│   │   ├── RecipeCard.astro
│   │   ├── RatingWidget.astro (Placeholder)
│   │   ├── InstagramEmbed.astro
│   │   ├── TikTokEmbed.astro
│   │   └── SocialFeed.astro
│   ├── content/             # Content Collections
│   │   ├── config.ts        # Schema-Definition
│   │   └── recipes/         # Rezept-Markdown-Dateien
│   │       ├── pizza-margherita.md
│   │       ├── pizza-napoli.md
│   │       └── pizza-prosciutto-funghi.md
│   ├── layouts/             # Layout-Komponenten
│   │   └── BaseLayout.astro
│   ├── lib/                 # Utilities & Helpers
│   │   └── supabase.ts      # Supabase Config (Placeholder)
│   ├── pages/               # Routen (File-based Routing)
│   │   ├── index.astro      # Homepage
│   │   ├── about.astro      # About-Seite
│   │   └── rezepte/
│   │       ├── index.astro  # Rezept-Übersicht
│   │       └── [slug].astro # Dynamische Rezept-Detail-Seite
│   └── styles/              # Globale Styles
│       └── global.scss
├── public/                  # Statische Assets
│   └── images/
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## 📝 Rezepte erstellen

### 1. Neue Rezept-Datei anlegen

Erstelle eine neue `.md` Datei in `src/content/recipes/`:

```bash
touch src/content/recipes/pizza-diavola.md
```

### 2. Frontmatter ausfüllen

Jedes Rezept benötigt folgende Frontmatter-Daten:

```yaml
---
title: "Pizza Diavola"
description: "Scharfe Pizza mit Salami Piccante und Chili"
image: "../../../public/images/placeholder.svg"
imageAlt: "Beschreibung für Accessibility"
prepTime: 120  # in Minuten
cookTime: 12   # in Minuten
difficulty: "medium"  # easy | medium | hard
servings: 4
tags: ["scharf", "fleisch", "italienisch"]
publishedAt: 2024-03-20  # YYYY-MM-DD
featured: false  # true für Homepage-Feature
ingredients:
  - item: "Pizzateig"
    amount: "4 Kugeln"
  - item: "Salami Piccante"
    amount: "200g"
  # ... weitere Zutaten
---

## Dein Rezept-Content hier

Schreibe dein Rezept in Markdown...
```

### 3. Bilder hinzufügen

Bilder können in `public/images/` abgelegt und im Frontmatter referenziert werden:

```yaml
image: "../../../public/images/pizza-diavola.jpg"
```

### 4. Build & Preview

```bash
npm run dev
```

Das neue Rezept erscheint automatisch auf der Rezept-Übersichtsseite!

## 🎨 Styling anpassen

### CSS Custom Properties

Alle Design-Tokens sind in `src/styles/global.scss` definiert:

```scss
:root {
  --color-primary: #d62828;
  --color-primary-dark: #9d0208;
  --font-heading: 'Playfair Display', Georgia, serif;
  // ... weitere Variablen
}
```

### Component Styles

Jede `.astro` Komponente hat scoped styles:

```astro
<style lang="scss">
  .my-component {
    color: var(--color-primary);
  }
</style>
```

## 🗄️ Phase 2: Supabase Rating-Integration

### Setup-Anleitung

#### 1. Supabase Projekt erstellen

1. Gehe zu [supabase.com](https://supabase.com)
2. Erstelle ein neues Projekt
3. Notiere dir **Project URL** und **Anon Key**

#### 2. Environment Variables

Erstelle `.env` im Root-Verzeichnis:

```env
PUBLIC_SUPABASE_URL=deine_project_url
PUBLIC_SUPABASE_ANON_KEY=dein_anon_key
```

⚠️ **Wichtig**: `.env` ist bereits in `.gitignore`!

#### 3. Supabase Client installieren

```bash
npm install @supabase/supabase-js
```

#### 4. Datenbank-Schema erstellen

Gehe zum **SQL Editor** in Supabase und führe aus:

```sql
-- Ratings Table
CREATE TABLE recipe_ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_slug TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  user_session TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index für Performance
CREATE INDEX idx_recipe_ratings_slug ON recipe_ratings(recipe_slug);

-- Row Level Security aktivieren
ALTER TABLE recipe_ratings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view ratings"
  ON recipe_ratings FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert ratings"
  ON recipe_ratings FOR INSERT
  WITH CHECK (true);
```

#### 5. Code aktivieren

In `src/lib/supabase.ts`:
- Uncomment die Client-Initialisierung
- Uncomment die Rating-Funktionen

In `src/components/RatingWidget.astro`:
- Setze `disabled={false}`
- Aktiviere das Client-Script

## 🔐 Phase 3: Google OAuth & Kommentare

### Geplante Features

1. **Google OAuth Login**
   - Supabase Auth konfigurieren
   - Google OAuth Provider einrichten
   - Login/Logout UI erstellen

2. **Kommentare**
   - Comments-Tabelle in Supabase
   - Kommentar-Komponente
   - Reply-Funktionalität

3. **User Features**
   - Profile-Seite
   - Favoriten-System
   - Eigene Notizen zu Rezepten

### Database Schema (Phase 3)

```sql
-- Comments Table
CREATE TABLE recipe_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_slug TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  content TEXT NOT NULL,
  parent_id UUID REFERENCES recipe_comments(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🛠️ Development

### Commands

```bash
# Development Server mit Hot Reload
npm run dev

# Type-Checking
npm run astro check

# Production Build
npm run build

# Production Preview
npm run preview
```

### TypeScript

Das Projekt nutzt **strict TypeScript**. Types sind in:
- `src/content/config.ts` (Content Schema)
- `src/lib/supabase.ts` (Supabase Types)

## 🚢 Deployment

### Empfohlene Plattformen

- **Vercel**: Zero-Config Deployment
- **Netlify**: Einfache CI/CD Integration
- **Cloudflare Pages**: Edge-Performance

### Environment Variables

Für Production folgende Variables setzen:

```
PUBLIC_SUPABASE_URL=your_url
PUBLIC_SUPABASE_ANON_KEY=your_key
```

### Build Command

```bash
npm run build
```

Output: `dist/`

## 📦 Dependencies

### Core
- `astro` - Static Site Generator
- `typescript` - Type Safety

### Styling
- `sass` - SCSS Support

### Future (Phase 2+)
- `@supabase/supabase-js` - Backend & Auth

## 🤝 Contributing

Dieses Projekt ist aktuell ein persönliches Projekt. Bei Fragen oder Anregungen gerne ein Issue öffnen!

## 📄 License

MIT License - Siehe LICENSE Datei

## 🙏 Credits

- **Astro**: https://astro.build
- **Supabase**: https://supabase.com
- **Design-Inspiration**: Traditionelle italienische Pizza-Kultur

---

**Built with ❤️ and 🍕 by Leka**
