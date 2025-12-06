# Quick Start Guide

## What You Have

A complete motorcycle service & repair platform with:

### User Features:
- Browse motorcycle repair shops across Europe
- Search and filter by location, services, brands
- Submit service requests to shops (with email notifications)
- Book appointments
- Leave reviews and ratings
- Save favorite shops
- Manage personal profile

### Technical Stack:
- React + Vite (frontend)
- Supabase (backend, database, auth)
- React Router (navigation)
- Full authentication system
- Real-time data with PostgreSQL

## Next Steps to Get Running

### 1. Set Up Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for it to initialize (1-2 minutes)
4. Go to **SQL Editor** and run the entire `supabase-schema.sql` file
5. Go to **Project Settings > API** and copy:
   - Project URL
   - Anon/public key

### 2. Configure Your Environment

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and paste your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 3. Add Sample Data (Optional)

Run the migration script to add sample shops:
```bash
node migrate-shops-data.js
```

Or manually insert shops via Supabase SQL Editor.

### 4. Start Using the App

The dev server is already running at: **http://localhost:5173/**

1. **Browse shops** - Visit the home page to see the shop directory
2. **Sign up** - Create an account to access all features
3. **Request service** - Click on a shop and submit a service request
4. **Manage appointments** - Book and track your appointments

## Key Features Implemented

### ✅ Authentication
- Sign up with email/password
- Login/logout
- Protected routes
- User profiles

### ✅ Shop Directory
- Search by name, city, or service
- Filter by country, service type, brand
- View shop details
- See reviews and ratings

### ✅ Service Requests
- Submit detailed service requests
- Track request status
- Shops receive email notifications (configure in Supabase)

### ✅ Appointments
- Book appointments with shops
- View appointment history
- Track appointment status

### ✅ Reviews & Ratings
- Leave reviews for shops
- 5-star rating system
- View other users' reviews

### ✅ User Profile
- Manage personal information
- Save favorite shops
- Track service history
- View all requests and appointments

## Email Notifications

When a biker submits a service request, shops should receive an email notification. To enable this:

### Option 1: Supabase Edge Functions (Recommended)
1. Create an Edge Function in Supabase
2. Use Resend or SendGrid for emails
3. Trigger on new service_requests insert

### Option 2: Database Trigger + External Service
1. Use the provided trigger in `supabase-schema.sql`
2. Listen to `pg_notify` events
3. Send emails via your preferred service

See `README-SETUP.md` for detailed email setup instructions.

## Project Structure

```
biker-service-app/
├── src/
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React contexts (Auth)
│   ├── lib/             # Supabase client & helpers
│   ├── pages/           # Page components
│   └── App.jsx          # Main app
├── supabase-schema.sql  # Database schema
├── migrate-shops-data.js # Data migration script
└── .env.example         # Environment template
```

## Database Tables

- `user_profiles` - User information
- `repair_shops` - Shop listings
- `service_requests` - Service requests from bikers
- `appointments` - Scheduled appointments
- `reviews` - Shop reviews
- `favorites` - User's favorite shops
- `motorcycles` - User's bikes (not yet implemented in UI)
- `shop_availability` - Shop scheduling

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run migration script
node migrate-shops-data.js
```

## Customization Ideas

1. **Add your own shops** - Use the Supabase dashboard or migration script
2. **Customize branding** - Edit colors in CSS files
3. **Add more services** - Update the service types in forms
4. **Enable map view** - Integrate Google Maps or Mapbox
5. **Add real-time chat** - Use Supabase Realtime
6. **Multi-language** - Add i18n support

## Troubleshooting

### Can't connect to Supabase?
- Check your `.env` file has the correct credentials
- Make sure you ran the SQL schema
- Verify your project is active in Supabase dashboard

### Authentication not working?
- Check Supabase > Authentication > Settings
- Enable email auth provider
- Configure email templates (optional)

### No shops showing up?
- Run the migration script: `node migrate-shops-data.js`
- Or manually add shops via Supabase dashboard
- Check that `is_active = true` for shops

## What's Next?

The foundation is complete! You can now:

1. **Deploy to production** (Vercel, Netlify, etc.)
2. **Add shop owner features** (manage requests, appointments)
3. **Implement payment processing**
4. **Add real-time notifications**
5. **Create mobile apps** (React Native)
6. **Add analytics dashboard**
7. **Integrate maps for location search**
8. **Add multi-language support**

## Support

- Supabase Docs: https://supabase.com/docs
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev

Enjoy your motorcycle service platform!
