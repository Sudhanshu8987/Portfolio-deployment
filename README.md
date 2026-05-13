# Portfolio Website - Angular

A modern, responsive portfolio website built with Angular to showcase your skills and projects.

## Features

- 🎨 Modern dark theme with cyan accent colors
- 📱 Fully responsive design
- ⚡ Smooth animations and transitions
- 🎯 Typing animation in hero section
- 📧 Working contact form with validation
- 🚀 Easy to customize

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v20.19+ or v22.12+)
- npm (comes with Node.js)
- Angular CLI (v18+)

## Installation

1. **Update Node.js** (if needed)
   - Download and install the latest Node.js version from [nodejs.org](https://nodejs.org/)

2. **Install Angular CLI globally**
   ```bash
   npm install -g @angular/cli
   ```

3. **Navigate to the project directory**
   ```bash
   cd portfolio
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

## Development Server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

```bash
ng serve
```

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

```bash
ng build --prod
```

## Customization

### Personal Information

1. **Update your name and details** in `src/app/components/home/home.component.html`
2. **Modify the about section** in `src/app/components/about/about.component.html`
3. **Edit your skills** in `src/app/components/skills/skills.component.ts`
4. **Add your projects** in `src/app/components/projects/projects.component.ts`
5. **Update contact information** in `src/app/components/contact/contact.component.html`

### Styling

- Main color scheme: Cyan (#00d4ff)
- Background: Dark (#0a0a14)
- All styles are in SCSS format in each component's `.scss` file
- Global styles are in `src/styles.scss`

### Adding Real Images

Replace the placeholder divs with actual images:

```html
<!-- In home.component.html -->
<div class="profile-img">
  <img src="assets/your-photo.jpg" alt="Your Name">
</div>
```

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── footer/
│   │   │   ├── home/
│   │   │   ├── about/
│   │   │   ├── skills/
│   │   │   ├── projects/
│   │   │   └── contact/
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   ├── assets/
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Deployment

### Deploy to GitHub Pages

1. Install Angular CLI deployment package:
   ```bash
   npm install angular-cli-ghpages --save-dev
   ```

2. Build and deploy:
   ```bash
   ng build --prod --base-href /your-username.github.io/
   ng deploy
   ```

### Deploy to Other Platforms

The `dist/` folder contains the production build that can be deployed to any static hosting service:
- Vercel
- Netlify
- Firebase Hosting
- AWS S3
- etc.

## Contributing

Feel free to fork this project and customize it to your needs!

## License

This project is open source and available under the [MIT License](LICENSE).