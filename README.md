# Portfolio

A personal portfolio website developed as part of my frontend development training at Developer Akademie.

The website presents my technical skills, selected projects and professional background. It provides visitors with an overview of my work and the opportunity to contact me directly.

## Live Demo

[Visit my Portfolio](https://marc-maehling.de)

## Features

- Responsive design for desktop, tablet and mobile devices
- Bilingual interface (English and German)
- Persistent language selection using Local Storage
- Interactive project previews and project overlays
- Live demonstrations of featured projects
- Links to GitHub repositories
- Contact form with input validation
- Server-side email processing using PHP
- Success and error feedback for contact form submissions
- Angular routing
- Locally hosted fonts
- Legal notice and privacy policy
- HTTPS-secured hosting

## Technologies Used

- Angular
- TypeScript
- HTML5
- SCSS
- PHP
- Git
- GitHub

## Featured Projects

### Join

A responsive Kanban task management application featuring user authentication, contact management and an interactive task board.

**Technologies:** HTML, CSS, JavaScript, Firebase

- [Live Demo](https://join.marc-maehling.de)
- [GitHub Repository](https://github.com/Fenris04/Join)

### Sharkie

A browser-based 2D underwater adventure game developed using object-oriented JavaScript and the HTML5 Canvas API. The game features animations, sound effects, enemies and keyboard and touch controls.

**Technologies:** JavaScript, HTML, CSS

- [Live Demo](https://sharkie.marc-maehling.de)
- [GitHub Repository](https://github.com/Fenris04/Sharkie)

### Pokédex

An interactive and responsive web application that retrieves Pokémon data from the PokéAPI and displays detailed information about individual Pokémon.

**Technologies:** JavaScript, HTML, CSS, REST API

- [Live Demo](https://pokedex.marc-maehling.de)
- [GitHub Repository](https://github.com/Fenris04/Pokedex)

## Project Structure

```text
public/
├── api/
├── assets/
└── .htaccess

src/
├── app/
│   ├── components/
│   ├── data/
│   ├── models/
│   ├── pages/
│   └── services/
├── index.html
└── styles.scss
```

The application is organized into reusable Angular components, dedicated pages, centralized data files, TypeScript models and services.

## Installation and Local Development

### Prerequisites

- Node.js
- npm
- Angular CLI

### Install Dependencies

Run the following command in the project directory:

```bash
npm install
```

### Start Development Server

```bash
ng serve
```

Open the application in your browser:

```text
http://localhost:4200/
```

The application automatically reloads when source files are modified.

## Production Build

To create a production build, run:

```bash
ng build
```

The generated production files are located in:

```text
dist/portfolio/browser/
```

## Contact Form

The contact form uses Angular Reactive Forms for input validation and Angular HttpClient to communicate with a server-side PHP script.

The PHP endpoint is located at:

```text
public/api/send-mail.php
```

The submitted information is processed on the server and forwarded to the configured email address.

A PHP-enabled web server with a working mail configuration is required for email delivery.

The Angular development server does not execute PHP. Therefore, the contact form cannot send emails when running exclusively through `ng serve`.

## Hosting and Deployment

The portfolio is hosted by netcup using a custom domain and HTTPS encryption.

The featured projects are hosted on dedicated subdomains.

The production build is deployed to the web server. An `.htaccess` file handles Angular client-side routing and allows direct access to individual application routes without interfering with the PHP endpoint or existing static files.

## Fonts

The following fonts are used throughout the website:

- Fira Code
- Karla

Both fonts are hosted locally within the project.

## Author

**Marc Mähling**

Frontend Developer

- [Portfolio](https://marc-maehling.de)
- [GitHub](https://github.com/Fenris04)
- [Email](mailto:kontakt@marc-maehling.de)

## Acknowledgements

This project was developed as part of my frontend development training at Developer Akademie.