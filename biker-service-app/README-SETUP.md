# EU Motorcycle Service & Repair Platform - Setup Guide

A modern, full-featured platform for bikers to find repair shops, request services, book appointments, and leave reviews.

## Features

### For Bikers:
- Browse and search motorcycle repair shops across Europe
- Filter by country, service type, and brand specialization
- Submit service requests directly to shops (shops receive email notifications)
- Book appointments with real-time availability
- Leave reviews and ratings for shops
- Save favorite shops
- Manage personal profile and motorcycle information
- Track service history

### For Shops:
- Create and manage shop profiles
- Receive service requests via email
- Manage appointment availability
- Respond to reviews

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Routing**: React Router v6
- **Styling**: Custom CSS
- **Date Handling**: date-fns

## Setup Instructions

### 1. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is created, go to the SQL Editor
3. Run the SQL script in `supabase-schema.sql` to create all tables, policies, and functions
4. Go to Project Settings > API to get your credentials:
   - Project URL
   - Anon/Public key

### 2. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 3. Install Dependencies

```bash
npm install
```

### 4. Add Sample Data (Optional)

You can add sample repair shops to your Supabase database. Here's an example SQL insert:

```sql
INSERT INTO public.repair_shops (
  name, country, city, address, phone, email, website,
  latitude, longitude,
  services, brands, certifications,
  price_range, description, is_active
) VALUES (
  'MotoTech Berlin',
  'Germany',
  'Berlin',
  'Hauptstraße 123, 10115 Berlin',
  '+49 30 12345678',
  'info@mototech-berlin.de',
  'https://mototech-berlin.de',
  52.5200,
  13.4050,
  ARRAY['General Repair', 'Engine Overhaul', 'Tire Service', 'Electrical'],
  ARRAY['BMW', 'Ducati', 'Honda', 'Yamaha'],
  ARRAY['TÜV Certified', 'BMW Authorized'],
  '€€€',
  'Professional motorcycle repair service in Berlin',
  true
);
```

Or use the existing `shops-data.json` to migrate your data.

### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 6. Set Up Email Notifications (Optional)

To enable email notifications when bikers submit service requests:

1. Go to Supabase Dashboard > Database > Functions
2. Create a new Edge Function or Database Function to send emails
3. You can use:
   - Supabase Edge Functions with Resend/SendGrid
   - Database triggers with pg_notify
   - Third-party services like Zapier/Make

Example trigger for new service requests:
```sql
CREATE OR REPLACE FUNCTION notify_shop_new_request()
RETURNS TRIGGER AS $$
BEGIN
  -- Send email notification to shop
  -- You can use pg_notify or an external service
  PERFORM pg_notify('new_service_request',
    json_build_object(
      'shop_email', (SELECT email FROM repair_shops WHERE id = NEW.shop_id),
      'user_email', (SELECT email FROM auth.users WHERE id = NEW.user_id),
      'service_type', NEW.service_type,
      'description', NEW.description
    )::text
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_new_service_request
  AFTER INSERT ON service_requests
  FOR EACH ROW
  EXECUTE FUNCTION notify_shop_new_request();
```

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Layout.jsx     # Main layout with navigation
│   └── ServiceRequestForm.jsx
├── contexts/          # React contexts
│   └── AuthContext.jsx
├── lib/              # Utilities and helpers
│   └── supabase.js   # Supabase client and helpers
├── pages/            # Page components
│   ├── Home.jsx      # Shop directory
│   ├── ShopDetail.jsx
│   ├── Login.jsx
│   ├── SignUp.jsx
│   ├── Profile.jsx
│   ├── ServiceRequests.jsx
│   ├── Appointments.jsx
│   └── Favorites.jsx
└── App.jsx           # Main app component
```

## Key Features Implementation

### Authentication
- Sign up with email/password
- Email verification (configure in Supabase)
- Protected routes for authenticated users
- User profile management

### Shop Discovery
- Real-time search and filtering
- Location-based search (if you add geolocation)
- Service and brand filtering
- Ratings and reviews

### Service Requests
- Submit detailed service requests
- Upload images (requires storage setup)
- Track request status
- Shop email notifications

### Appointments
- Book appointments with shops
- View appointment history
- Status tracking

### Reviews & Ratings
- Leave reviews for shops
- Star ratings (1-5)
- Helpful votes system

## Database Schema

The application uses the following main tables:
- `user_profiles` - Extended user information
- `repair_shops` - Shop listings
- `service_requests` - Service request submissions
- `appointments` - Scheduled appointments
- `reviews` - Shop reviews and ratings
- `favorites` - User's favorite shops
- `motorcycles` - User's registered motorcycles
- `shop_availability` - Shop scheduling

All tables have Row Level Security (RLS) enabled for secure access.

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy

You can deploy to:
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **Supabase Hosting**: Follow Supabase hosting docs

Make sure to set environment variables in your deployment platform.

## Environment Variables

Required:
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

## Security Notes

1. Row Level Security (RLS) is enabled on all tables
2. User can only access their own data
3. Shops can only manage their own listings
4. Anonymous users can browse shops (read-only)

## Future Enhancements

- Real-time chat between users and shops
- Map view with shop locations
- Advanced search with radius
- Multi-language support
- Mobile app (React Native)
- Shop analytics dashboard
- Payment integration
- Warranty tracking
- Parts marketplace

## Support

For issues or questions:
- Check Supabase documentation: https://supabase.com/docs
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev

## License

MIT
