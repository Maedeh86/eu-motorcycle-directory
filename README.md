# 🏍️ EU Motorcycle Service Directory

A full-featured web application for finding and booking motorcycle repair services across the European Union.

## 🌟 Features

- **🔍 Advanced Search** - Search by shop name, city, service type, or brand
- **🌍 EU Coverage** - Repair shops across all European countries
- **📅 Appointment Booking** - Book service appointments directly
- **⭐ Reviews & Ratings** - Read and write shop reviews
- **❤️ Favorites** - Save your preferred repair shops
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **👤 User Accounts** - Personal profile and service history
- **📝 Service Requests** - Request quotes and services from shops

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Custom CSS with modern gradients
- **Deployment**: Ready for Vercel/Netlify

## 📁 Project Structure

```
eu-motorcycle-directory/
├── biker-service-app/          # React application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── contexts/           # React contexts (Auth)
│   │   ├── lib/                # Supabase client & helpers
│   │   ├── pages/              # Page components
│   │   └── App.jsx             # Main app component
│   ├── .env                    # Environment variables (not in repo)
│   └── package.json
├── supabase-schema.sql         # Database schema
├── sample-shops-insert.sql     # Sample shop data
├── motorcycle-directory.html   # Standalone HTML version
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd eu-motorcycle-directory
   ```

2. **Install dependencies**
   ```bash
   cd biker-service-app
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run `supabase-schema.sql`
   - (Optional) Run `sample-shops-insert.sql` for sample data

4. **Configure environment variables**
   ```bash
   cd biker-service-app
   cp .env.example .env
   ```

   Edit `.env` and add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   Navigate to `http://localhost:5173`

## 📊 Database Schema

The application uses PostgreSQL with the following main tables:

- `user_profiles` - Extended user information
- `repair_shops` - Motorcycle repair shop listings
- `reviews` - User reviews and ratings
- `appointments` - Service appointments
- `service_requests` - Service request quotes
- `motorcycles` - User's registered motorcycles
- `favorites` - User's favorite shops
- `shop_availability` - Shop scheduling

## 🎨 Features Overview

### For Bikers

- Browse repair shops across Europe
- Filter by location, services, and brands
- Book appointments online
- Request service quotes
- Write and read reviews
- Save favorite shops
- Track service history

### For Shop Owners

- Manage shop profile and services
- View and respond to service requests
- Manage appointment calendar
- Track customer reviews

## 🔐 Authentication

- Email/password authentication
- Protected routes for authenticated users
- User profile management
- Session persistence

## 📱 Pages

- **Home** (`/`) - Browse and search shops
- **Shop Detail** (`/shop/:id`) - Detailed shop information
- **Login** (`/login`) - User login
- **Sign Up** (`/signup`) - User registration
- **Profile** (`/profile`) - User profile management
- **Appointments** (`/appointments`) - Manage appointments
- **Service Requests** (`/service-requests`) - Track service requests
- **Favorites** (`/favorites`) - Saved shops

## 🚀 Deployment

### Build for production

```bash
cd biker-service-app
npm run build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the dist/ folder to Netlify
```

## 🔧 Development

### Run linter

```bash
npm run lint
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 📝 License

MIT License - feel free to use this project for your own purposes

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for the motorcycle community across Europe 🏍️**
