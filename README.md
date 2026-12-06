# CLAY — The Pottery Studio

**Shape something beautiful.**

CLAY is an interactive 3D pottery studio that brings the traditional art of ceramics into a digital environment. Create, customize and explore unique pottery designs through real-time procedural geometry, ceramic materials and studio lighting.

Designed and engineered with a focus on simplicity, creativity and modern web technologies.

![CLAY Desktop Studio](docs/screenshots/desktop-studio.png)

## Features

- **Interactive 3D Studio** — Real-time pottery visualization with rotation and zoom controls.
- **Procedural Geometry** — Dynamically generated hollow pottery meshes.
- **Shape Library** — Five pottery forms: Vase, Bowl, Cup, Bottle and Planter.
- **Dimension Customization** — Adjustable height, width, opening, base and curvature.
- **Clay Colours** — Eight carefully selected ceramic-inspired colours.
- **Material Finishes** — Matte ceramic, glazed ceramic and natural clay.
- **Studio Lighting** — Multiple lighting presets for different visual atmospheres.
- **PNG Export** — Download customized pottery creations as PNG images.
- **Persistent Designs** — Automatically preserve design preferences using local storage.
- **Responsive Interface** — Designed for desktop, tablet and mobile devices.
- **Accessibility** — Keyboard controls, accessible form elements and reduced-motion support.
- **Error Handling** — Graceful fallback for 3D rendering failures.

## Screenshots

### Customized Studio

![Customized Studio](docs/screenshots/customized-studio.png)

### Mobile Experience

<img src="docs/screenshots/mobile-studio.png" alt="CLAY mobile studio" width="320" />

### Exported Creation

![Exported Pottery](docs/screenshots/exported-creation.png)

## Technology Stack

| Technology        | Purpose                                  |
| ----------------- | ---------------------------------------- |
| React             | User interface                           |
| TypeScript        | Type-safe application development        |
| Vite              | Development and production build tooling |
| Three.js          | 3D graphics and procedural geometry      |
| React Three Fiber | Declarative 3D rendering                 |
| React Three Drei  | 3D scene utilities                       |
| Tailwind CSS      | Styling and responsive design            |
| Zustand           | Application state management             |
| Lucide React      | Interface icons                          |
| Vitest            | Automated testing                        |
| ESLint            | Code quality                             |
| Prettier          | Code formatting                          |

## Design Philosophy

CLAY combines organic minimalism with a contemporary editorial aesthetic inspired by natural ceramic materials.

The visual identity uses warm neutral colours, terracotta accents, refined typography and soft studio lighting to create a calm and focused creative environment.

**Typography:** Cormorant Garamond and DM Sans.

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- A modern browser with WebGL support

### Installation

```bash
git clone https://github.com/ChamiNarasinghe/clay-pottery-studio.git

cd clay-pottery-studio

npm install

npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

| Command                 | Description                    |
| ----------------------- | ------------------------------ |
| `npm run dev`           | Start the development server   |
| `npm run build`         | Create a production build      |
| `npm run preview`       | Preview the production build   |
| `npm run lint`          | Run ESLint                     |
| `npm run typecheck`     | Verify TypeScript types        |
| `npm run format`        | Format project files           |
| `npm run format:check`  | Verify code formatting         |
| `npm run test`          | Run automated tests            |
| `npm run test:coverage` | Generate test coverage reports |

## Project Structure

```text
clay-pottery-studio/
├── docs/
│   └── screenshots/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── features/
│   │   └── pottery/
│   │       ├── components/
│   │       ├── engine/
│   │       ├── export/
│   │       ├── presets/
│   │       ├── scene/
│   │       ├── store/
│   │       └── types/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── test/
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── LICENSE
└── README.md
```

## Quality Assurance

The application includes automated tests covering procedural geometry, state management, image export, error boundaries and reduced-motion preferences.

| Quality Check                    | Result    |
| -------------------------------- | --------- |
| Automated tests                  | 73 passed |
| Test suites                      | 8 passed  |
| ESLint                           | Passed    |
| TypeScript                       | Passed    |
| Production build                 | Passed    |
| Desktop Lighthouse accessibility | 100/100   |
| Mobile Lighthouse accessibility  | 100/100   |

Lighthouse results reflect automated accessibility audits and do not constitute full accessibility certification.

## Privacy

CLAY operates entirely on the client side. Pottery designs are stored locally in the browser, and PNG exports are generated directly on the user's device.

No account, backend service or database is required.

## Author

**Chami Narasinghe**

Software Engineer

- GitHub: [ChamiNarasinghe](https://github.com/ChamiNarasinghe)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

_A little imagination. A little earth._

Designed & engineered by Chami Narasinghe.
