# YEHA Niagara Falls Tours - Premium Tourism Website

A stunning, motion-rich, 3D-enhanced travel & tourism website built with Next.js, React, Node.js, Express, MySQL, TailwindCSS, and Framer Motion.

## 🚀 Features

- **Premium Design**: Cinematic hero sections, 3D effects, glassmorphism
- **Smooth Animations**: Framer Motion throughout, parallax scrolling
- **Tour Packages**: Interactive 3D cards with hover effects
- **Admin Dashboard**: Full CRUD operations for tours, bookings, testimonials
- **Responsive**: Mobile-first design with dark mode support
- **SEO Optimized**: Meta tags, Open Graph, structured data

## 📦 Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TailwindCSS, Framer Motion, Three.js
- **Backend**: Node.js, Express, MySQL, Sequelize
- **Authentication**: JWT
- **Forms**: React Hook Form + Zod validation

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- MySQL 8+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd canada-tour
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables

Create `.env.local` in the root:
```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=yeha_tours

# JWT
JWT_SECRET=your_secret_key_here

# Server
NEXT_PUBLIC_API_URL=http://localhost:5000
PORT=5000
```

4. Initialize database
```bash
cd backend
node sql/setup.js
```

5. Run development servers
```bash
# Run both frontend and backend
npm run dev:all

# Or separately:
npm run dev      # Frontend (Next.js)
npm run server   # Backend (Express)
```

## 📁 Project Structure

```
canada-tour/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/              # Utilities, API calls
│   └── styles/           # Global styles
├── backend/
│   ├── config/           # Database config
│   ├── routes/           # API routes
│   ├── controllers/      # Business logic
│   ├── models/           # Sequelize models
│   └── sql/              # SQL schemas
└── public/               # Static assets
```

## 🎨 Key Components

- **HeroSection**: Full-screen video with animated text
- **TourCard**: 3D interactive tour cards
- **TestimonialCarousel**: Auto-scrolling reviews
- **Gallery**: Masonry layout with lightbox
- **AdminDashboard**: Full admin panel

## 📝 API Endpoints

### Tours
- `GET /api/tours` - Get all tours
- `GET /api/tours/:id` - Get tour by ID
- `POST /api/tours` - Create tour (admin)
- `PUT /api/tours/:id` - Update tour (admin)
- `DELETE /api/tours/:id` - Delete tour (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings (admin)
- `PUT /api/bookings/:id` - Update booking status

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Create testimonial
- `DELETE /api/testimonials/:id` - Delete (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin)

### Admin Auth
- `POST /api/admin/login` - Admin login
- `POST /api/admin/register` - Register admin

## 🎯 Admin Access

Default admin credentials (change after first login):
- Username: `admin`
- Password: `admin123`

## 📄 License

Proprietary - YEHA Niagara Falls Tours

