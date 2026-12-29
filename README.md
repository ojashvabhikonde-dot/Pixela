📸 Pixela Photography Club

Behind the Glass | Official Photography & Visual Storytelling Collective

<p align="center">
  <strong>Capturing Perspectives. Creating Stories. Building Community.</strong>
</p><p align="center">
  The official website of Pixela Photography Club, Oriental Group of Institutes (OGI), Bhopal.
</p>---

🌐 About Pixela

Pixela Photography Club is the official student-led photography, cinematography, and visual storytelling collective of the Oriental Group of Institutes, Bhopal.

Founded during the 2023–2024 academic session, Pixela provides a creative platform for students passionate about photography, filmmaking, cinematography, visual design, and storytelling.

The club brings together creative minds to explore different perspectives, document campus experiences, organize photography events, conduct photowalks, and showcase visual narratives.

This website serves as the club's official digital identity, bringing its people, creative work, achievements, events, and history together in one place.

Our philosophy: Behind every frame is a story worth telling.

---

✨ Website Features

The website is designed to provide an immersive visual experience while maintaining a structured and accessible presentation of the club.

1. Dual Interactive UI Modes

The website features two distinct visual experiences that users can switch between seamlessly.

- Cinema Mode: A dark, cinematic interface focused on immersive visuals, high-contrast typography, and photography-driven storytelling.
- Prism Mode: An alternative visual experience featuring a different visual identity, interface styling, and navigation experience.
- Seamless switching between both interfaces.
- Dedicated navigation and page experiences for each mode.

2. Home Page

The landing page introduces Pixela through a visually immersive experience.

Key elements include:

- Bold introduction to Pixela and its philosophy, "Behind the Glass".
- Looping background video showcase.
- Featured events and club highlights.
- Introduction to the club's creative identity.
- Three core pillars:
  - Perspective: Exploring the world through different lenses.
  - Chromaticity: Understanding the language of colours, light, and composition.
  - Shared Growth: Learning, collaborating, and growing together as a creative community.

3. About Page

A detailed timeline and overview of Pixela's journey from its establishment to the present.

Highlights include:

- Club foundation and early development (2023–2024).
- Photography activities and creative initiatives.
- Photowalks at Manuabhan Tekri and ITH Bhopal.
- Club exhibitions and campus photography coverage.
- Flagship exhibition: Shutter Stories 2026.
- Evolution of the club's creative community and leadership.

4. Leadership & Faculty

A dedicated section recognizing the people responsible for guiding and managing the club.

Faculty Coordinator

- Dr. Sumit Vasishtha
- HOD, Artificial Intelligence and Machine Learning Department, Oriental Group of Institutes.

Current Core Leadership

Position| Name
Prime| Sarthak Gargav
Co-Prime| Anugya Jha
Chief| Ojashva Bhikonde

5. Interactive Crew Directory

An interactive showcase of the official Pixela crew.

Features include:

- Six-column responsive crew showcase.
- Individual crew member portraits.
- Three.js-powered visual backdrops.
- Face-framed portrait presentation.
- Interactive profile modals.
- Individual Instagram and LinkedIn profile links.
- Organized presentation of the club's creative team.

6. Alumni Timeline

A dedicated section celebrating the former leadership and members who contributed to Pixela's development.

The timeline documents leadership across three academic tenures:

- 2025–2026
- 2024–2025
- 2023–2024

It preserves the club's history and recognizes the contributions of previous teams.

7. Photography Gallery

A curated visual archive featuring photographs and creative work from Pixela's activities.

Gallery categories include:

- Campus events and institutional activities.
- Photography photowalks.
- Club activities and creative sessions.
- Shutter Stories exhibition.
- Winning photographs and featured submissions.

The gallery highlights the creative work of club members and documents important moments from the institute.

8. Contact Page

A dedicated contact section providing official communication channels.

Includes:

- Official club email address.
- Faculty coordinator contact.
- Instagram profile.
- LinkedIn presence.

---

🛠️ Technology Stack

The website is built using a modern frontend development stack, focusing on performance, maintainability, animations, and immersive visual experiences.

Technology| Purpose
React 18| Component-based UI development
TypeScript| Static typing and maintainable code
Vite 6| Development server and build tooling
Tailwind CSS v4| Utility-first styling
React Router DOM v7| Client-side routing and navigation
Framer Motion| UI animations and transitions
Three.js| Interactive 3D visual experiences
Lucide React| Consistent iconography
npm| Package management

Frontend Architecture

- Component-based application architecture.
- Reusable shared UI components.
- Separate page structures for Cinema and Prism modes.
- Centralized data organization.
- Route-based navigation.
- Animation-driven interactions.
- Modular styling and page composition.

---

📂 Project Structure

The project follows a modular directory structure to separate reusable components, application pages, content data, and alternative UI experiences.

pixela-website/
│
├── public/
│   └── media/
│       ├── crew/              # Crew portraits
│       ├── events/            # Event photographs
│       ├── alumni/            # Alumni photographs
│       ├── faculty/           # Faculty photographs
│       ├── gallery/           # Gallery images
│       └── videos/            # Background videos
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar             # Navigation components
│   │   ├── Footer             # Shared footer
│   │   ├── Three.js backdrops # 3D visual components
│   │   └── Shared UI          # Reusable interface elements
│   │
│   ├── data/
│   │   ├── faculty            # Faculty information
│   │   ├── leadership         # Core leadership data
│   │   ├── crew               # Crew directory
│   │   ├── alumni             # Alumni records
│   │   ├── events             # Event information
│   │   └── gallery            # Gallery content
│   │
│   ├── pages/
│   │   ├── Home               # Landing page
│   │   ├── About              # Club history and overview
│   │   ├── Leadership         # Leadership and crew
│   │   ├── Gallery            # Photography showcase
│   │   └── Contact            # Contact information
│   │
│   ├── prism/
│   │   ├── Pages              # Prism mode pages
│   │   └── Navigation         # Prism navigation
│   │
│   ├── App.tsx                # Main application
│   └── main.tsx               # Application entry point
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md

Note: This is a conceptual overview of the project structure. Individual filenames may differ in the actual repository.

---

🚀 Getting Started

Follow these instructions to run the Pixela website locally.

Prerequisites

Make sure the following tools are installed:

- Node.js: Version 18 or higher recommended.
- npm: Node Package Manager.
- Git: For cloning the repository.

Verify your installation:

node -v
npm -v
git --version

1. Clone the Repository

git clone <repository-url>

Navigate to the project directory:

cd pixela-website

2. Install Dependencies

Install all required project dependencies:

npm install

3. Start the Development Server

Run the Vite development server:

npm run dev

Open the local URL displayed in your terminal, typically:

http://localhost:5173

4. Create a Production Build

To type-check and generate the optimized production build:

npm run build

5. Preview the Production Build

Run the local production preview:

npm run preview

---

🎨 Design Philosophy

Pixela's website is built around the idea that photography is more than capturing an image. It is about perspective, emotion, composition, and storytelling.

The visual experience focuses on:

- Visual Storytelling: Presenting content through photography and cinematic elements.
- Immersive Interactions: Using motion and 3D elements to create engaging experiences.
- Creative Identity: Establishing a distinctive digital identity for the club.
- Community Representation: Giving every crew member and alumnus a place in the club's story.
- Visual Consistency: Maintaining a recognizable design language across different sections.

---

👥 Club Leadership

Faculty Coordinator

Dr. Sumit Vasishtha
HOD, AIML Department, Oriental Group of Institutes, Bhopal.

Core Leadership (Current)

- Sarthak Gargav — Prime
- Anugya Jha — Co-Prime
- Ojashva Bhikonde — Chief

---

📬 Contact & Connect

For collaborations, institutional activities, photography coverage, and other club-related enquiries, reach out through the following official channels.

Platform| Details
Club Email| pixela@oriental.ac.in
Faculty Coordinator| Sumitvashishtha@oriental.ac.in
Instagram| "@pixela.jpeg" (https://www.instagram.com/pixela.jpeg/)
LinkedIn| Pixela Photography Club

Institution: Oriental Group of Institutes (OGI), Bhopal, Madhya Pradesh, India.

---

🏷️ Project Information

Detail| Information
Project| Pixela Official Website
Organization| Pixela Photography Club
Institution| Oriental Group of Institutes
Category| Official Club Website
Domain| Photography, Cinematography & Visual Storytelling
Development| React + TypeScript
Build Tool| Vite

---

<p align="center">
  <strong>PIXELA — BEHIND THE GLASS.</strong>
  <br/>
  Every frame has a story. Every perspective matters.
</p><p align="center">
  Made with creativity by the Pixela community.
</p>