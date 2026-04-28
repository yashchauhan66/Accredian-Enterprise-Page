# Accredian Enterprise Clone

A clean, professional, and responsive partial clone of [Accredian Enterprise](https://enterprise.accredian.com/) built with Next.js 15 (App Router), Tailwind CSS, and React.

##  Getting Started

### 1. Prerequisites
- Node.js 18.x or later
- npm or yarn

### 2. Installation
Clone the repository and install dependencies:
```bash
cd accredian-clone
npm install
```

### 3. Run Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

##  Project Structure
- `app/`: Next.js App Router files (Pages, Layout, API)
- `components/`: Reusable UI components (Navbar, Hero, LeadForm, etc.)
- `public/`: Static assets and images

##  My Approach
- **Mobile-First Design**: Used Tailwind's utility-first approach to ensure the site looks great on all devices.
- **Modular Components**: Broke down the landing page into logical sections (Hero, Features, How it Works) for better maintainability and readability.
- **Smooth Navigation**: Implemented native CSS smooth scrolling for a premium feel without extra libraries.
- **Clean API Integration**: Created a simple Next.js API route to handle lead submissions with basic state management in the frontend.

##  AI Usage Explanation
I used AI as a "pair programmer" to bounce off ideas for the layout and to help with some repetitive Tailwind classes. It specifically helped me refine the color palette to match Accredian's brand and assisted in structuring the API route logic to keep it simple yet functional. Most of the architectural decisions and component breakdowns were done manually to ensure the code remains human-readable and doesn't feel over-engineered.

##  Future Improvements
- **CMS Integration**: Connect the testimonials and features to a headless CMS like Sanity.
- **Database**: Connect the `/api/lead` route to MongoDB or PostgreSQL to store lead data.
- **Form Validation**: Add more robust client-side validation using Zod or React Hook Form.
- **Dark Mode**: Add a toggle for dark mode support.

---
Built by Yash Chauhan for the Accredian Internship Assignment.
