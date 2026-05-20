# Shri Ji Baba Saraswati V.P. Mahavidhyalaya Website

A modern, responsive college website built with Next.js 16, React 19, Tailwind CSS, and Framer Motion. This website showcases the institution's academic programs, faculty, facilities, and provides an easy admission portal.

## Features

### 🏠 **Home Page**
- Stunning hero section with campus imagery
- Floating statistics (students, faculty, placement rate, courses)
- About section with institutional mission and vision
- Why choose us section with 6 key features
- Courses showcase with interactive cards
- Notice board with latest announcements
- Student testimonials section
- Statistics section highlighting achievements
- Call-to-action for admissions

### 📚 **Additional Pages**

#### Faculty Page
- Display of all faculty members with qualifications
- Organized by department
- Professional cards with hover effects

#### Admissions Page
- Multi-step application form (4 steps)
- Personal information collection
- Educational background verification
- Course selection interface
- Address details capture
- Important dates, requirements, and fee information

#### Gallery Page
- Masonry grid layout
- Category filtering (Campus, Facilities, Events, Students)
- Lightbox modal for image viewing
- Responsive design for all devices

#### Notices Page
- Latest announcements and updates
- Category-based organization
- Sidebar with important links
- Email subscription option
- FAQ section

#### Contact Page
- Comprehensive contact information
- Contact form with validation
- Office hours and location details
- FAQ section with 6 common questions
- Beautiful card-based layout

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.4
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion 12.38.0
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Geist and Geist Mono

## Color Scheme

- **Primary**: Orange (#D97706) - College branding
- **Secondary**: Dark Blue (#1E3A8A) - Professional tone
- **Background**: Off-white (#FAFAF8)
- **Foreground**: Dark Gray (#1F2937)
- **Accent**: Complementary orange

## Project Structure

```
.
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   ├── globals.css          # Theme variables and global styles
│   ├── faculty/
│   │   └── page.tsx         # Faculty listing page
│   ├── admissions/
│   │   └── page.tsx         # Multi-step admission form
│   ├── gallery/
│   │   └── page.tsx         # Image gallery with masonry layout
│   ├── notices/
│   │   └── page.tsx         # Notices and announcements
│   └── contact/
│       └── page.tsx         # Contact page with form
├── components/
│   ├── Navbar.tsx           # Navigation bar with mobile menu
│   ├── Footer.tsx           # Footer with links and info
│   └── Cards.tsx            # Reusable card components
│       ├── CourseCard
│       ├── FacultyCard
│       ├── FeatureCard
│       ├── TestimonialCard
│       └── NoticeCard
├── lib/
│   └── data.ts              # Static data for courses, faculty, etc.
├── public/
│   ├── logo.jpg             # College logo
│   └── campus.jpg           # Campus imagery
└── package.json             # Dependencies and scripts
```

## Key Components

### Navbar
- Sticky navigation with smooth scroll
- Mobile-responsive hamburger menu
- Quick apply button
- Smooth animations with Framer Motion

### Cards
Reusable card components with animations:
- **CourseCard**: Display course information with duration
- **FacultyCard**: Show faculty with qualifications
- **FeatureCard**: Highlight institutional features
- **TestimonialCard**: Display student reviews with ratings
- **NoticeCard**: Show announcements with categories

### Data Management
All content is managed in `/lib/data.ts`:
- Courses (6 programs)
- Faculty members (6 profiles)
- Testimonials (4 student reviews)
- Features (6 key points)
- Notices (8+ announcements)
- Statistics (4 metrics)

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser
# http://localhost:3000
```

### Build & Deploy

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Customization

### Update College Information
Edit `/lib/data.ts` to update:
- Courses and programs
- Faculty members and qualifications
- Testimonials and reviews
- Features and achievements
- Notices and announcements

### Modify Theme Colors
Edit `/app/globals.css`:
- `--primary`: Main brand color
- `--secondary`: Secondary color
- `--background`: Background color
- `--foreground`: Text color

### Add Images
Place images in `/public/` and reference them:
```tsx
<img src="/image-name.jpg" alt="Description" />
```

## Performance Features

- Server-side rendering for fast initial loads
- CSS-in-JS with Tailwind for minimal bundle size
- Image optimization with Next.js Image component
- Smooth animations with Framer Motion
- Responsive design for mobile, tablet, and desktop

## Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Student portal login system
- Online fee payment integration
- Interactive campus virtual tour
- Blog for college news and updates
- Alumni network section
- Online counseling chatbot
- Course inquiry form with automated responses

## License

This project is created for Shri Ji Baba Saraswati V.P. Mahavidhyalaya.

## Support

For questions or support regarding this website, please contact:
- Email: info@mahavidhyalaya.edu
- Phone: +91 (0565) 242-3456
