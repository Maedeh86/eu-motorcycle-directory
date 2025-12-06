-- EU Motorcycle Service & Repair Platform - Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- =====================================================
-- USERS PROFILES TABLE
-- =====================================================
-- Extends Supabase auth.users with additional profile info
CREATE TABLE public.user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Policies for user_profiles
CREATE POLICY "Users can view their own profile"
  ON public.user_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.user_profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.user_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- =====================================================
-- REPAIR SHOPS TABLE
-- =====================================================
CREATE TABLE public.repair_shops (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  postal_code TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  location GEOGRAPHY(POINT),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  services TEXT[] DEFAULT '{}',
  brands TEXT[] DEFAULT '{}',
  certifications TEXT[] DEFAULT '{}',
  business_hours JSONB,
  price_range TEXT CHECK (price_range IN ('€', '€€', '€€€', '€€€€')),
  description TEXT,
  images TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  owner_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_repair_shops_country ON public.repair_shops(country);
CREATE INDEX idx_repair_shops_city ON public.repair_shops(city);
CREATE INDEX idx_repair_shops_location ON public.repair_shops USING GIST(location);
CREATE INDEX idx_repair_shops_services ON public.repair_shops USING GIN(services);
CREATE INDEX idx_repair_shops_brands ON public.repair_shops USING GIN(brands);

-- Enable Row Level Security
ALTER TABLE public.repair_shops ENABLE ROW LEVEL SECURITY;

-- Policies for repair_shops
CREATE POLICY "Anyone can view active shops"
  ON public.repair_shops FOR SELECT
  USING (is_active = true);

CREATE POLICY "Shop owners can update their own shops"
  ON public.repair_shops FOR UPDATE
  USING (auth.uid() = owner_id);

CREATE POLICY "Authenticated users can create shops"
  ON public.repair_shops FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

-- =====================================================
-- REVIEWS TABLE
-- =====================================================
CREATE TABLE public.reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  shop_id UUID REFERENCES public.repair_shops(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  title TEXT,
  comment TEXT,
  service_type TEXT,
  images TEXT[] DEFAULT '{}',
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(shop_id, user_id) -- One review per user per shop
);

-- Indexes
CREATE INDEX idx_reviews_shop_id ON public.reviews(shop_id);
CREATE INDEX idx_reviews_user_id ON public.reviews(user_id);
CREATE INDEX idx_reviews_rating ON public.reviews(rating);

-- Enable Row Level Security
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Policies for reviews
CREATE POLICY "Anyone can view reviews"
  ON public.reviews FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create reviews"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reviews"
  ON public.reviews FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own reviews"
  ON public.reviews FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- SERVICE REQUESTS TABLE
-- =====================================================
CREATE TABLE public.service_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  shop_id UUID REFERENCES public.repair_shops(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  motorcycle_brand TEXT,
  motorcycle_model TEXT,
  motorcycle_year INTEGER,
  service_type TEXT NOT NULL,
  description TEXT NOT NULL,
  urgency TEXT CHECK (urgency IN ('low', 'medium', 'high', 'emergency')) DEFAULT 'medium',
  preferred_date DATE,
  images TEXT[] DEFAULT '{}',
  status TEXT CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected', 'completed', 'cancelled')) DEFAULT 'pending',
  shop_notes TEXT,
  estimated_cost DECIMAL(10, 2),
  estimated_duration TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_service_requests_shop_id ON public.service_requests(shop_id);
CREATE INDEX idx_service_requests_user_id ON public.service_requests(user_id);
CREATE INDEX idx_service_requests_status ON public.service_requests(status);

-- Enable Row Level Security
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;

-- Policies for service_requests
CREATE POLICY "Users can view their own service requests"
  ON public.service_requests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Shop owners can view requests for their shops"
  ON public.service_requests FOR SELECT
  USING (auth.uid() IN (SELECT owner_id FROM public.repair_shops WHERE id = shop_id));

CREATE POLICY "Users can create service requests"
  ON public.service_requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own pending requests"
  ON public.service_requests FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending');

CREATE POLICY "Shop owners can update requests for their shops"
  ON public.service_requests FOR UPDATE
  USING (auth.uid() IN (SELECT owner_id FROM public.repair_shops WHERE id = shop_id));

-- =====================================================
-- APPOINTMENTS TABLE
-- =====================================================
CREATE TABLE public.appointments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  shop_id UUID REFERENCES public.repair_shops(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  service_request_id UUID REFERENCES public.service_requests(id) ON DELETE SET NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  service_type TEXT NOT NULL,
  motorcycle_info JSONB,
  notes TEXT,
  status TEXT CHECK (status IN ('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show')) DEFAULT 'scheduled',
  reminder_sent BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_appointments_shop_id ON public.appointments(shop_id);
CREATE INDEX idx_appointments_user_id ON public.appointments(user_id);
CREATE INDEX idx_appointments_date ON public.appointments(appointment_date);
CREATE INDEX idx_appointments_status ON public.appointments(status);

-- Enable Row Level Security
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Policies for appointments
CREATE POLICY "Users can view their own appointments"
  ON public.appointments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Shop owners can view appointments for their shops"
  ON public.appointments FOR SELECT
  USING (auth.uid() IN (SELECT owner_id FROM public.repair_shops WHERE id = shop_id));

CREATE POLICY "Users can create appointments"
  ON public.appointments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own future appointments"
  ON public.appointments FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Shop owners can update appointments for their shops"
  ON public.appointments FOR UPDATE
  USING (auth.uid() IN (SELECT owner_id FROM public.repair_shops WHERE id = shop_id));

-- =====================================================
-- FAVORITES TABLE
-- =====================================================
CREATE TABLE public.favorites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  shop_id UUID REFERENCES public.repair_shops(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, shop_id)
);

-- Indexes
CREATE INDEX idx_favorites_user_id ON public.favorites(user_id);
CREATE INDEX idx_favorites_shop_id ON public.favorites(shop_id);

-- Enable Row Level Security
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Policies for favorites
CREATE POLICY "Users can view their own favorites"
  ON public.favorites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites"
  ON public.favorites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove favorites"
  ON public.favorites FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- MOTORCYCLES TABLE (User's bikes)
-- =====================================================
CREATE TABLE public.motorcycles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  vin TEXT,
  license_plate TEXT,
  color TEXT,
  mileage INTEGER,
  notes TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_motorcycles_user_id ON public.motorcycles(user_id);

-- Enable Row Level Security
ALTER TABLE public.motorcycles ENABLE ROW LEVEL SECURITY;

-- Policies for motorcycles
CREATE POLICY "Users can view their own motorcycles"
  ON public.motorcycles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create motorcycles"
  ON public.motorcycles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own motorcycles"
  ON public.motorcycles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own motorcycles"
  ON public.motorcycles FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- SHOP AVAILABILITY TABLE
-- =====================================================
CREATE TABLE public.shop_availability (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  shop_id UUID REFERENCES public.repair_shops(id) ON DELETE CASCADE NOT NULL,
  day_of_week INTEGER CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0 = Sunday
  date DATE, -- For specific date overrides
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT true,
  slot_duration_minutes INTEGER DEFAULT 60,
  max_concurrent_bookings INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT check_time_or_date CHECK (day_of_week IS NOT NULL OR date IS NOT NULL)
);

-- Indexes
CREATE INDEX idx_shop_availability_shop_id ON public.shop_availability(shop_id);
CREATE INDEX idx_shop_availability_date ON public.shop_availability(date);
CREATE INDEX idx_shop_availability_day ON public.shop_availability(day_of_week);

-- Enable Row Level Security
ALTER TABLE public.shop_availability ENABLE ROW LEVEL SECURITY;

-- Policies for shop_availability
CREATE POLICY "Anyone can view shop availability"
  ON public.shop_availability FOR SELECT
  USING (true);

CREATE POLICY "Shop owners can manage their availability"
  ON public.shop_availability FOR ALL
  USING (auth.uid() IN (SELECT owner_id FROM public.repair_shops WHERE id = shop_id));

-- =====================================================
-- VIEWS FOR ANALYTICS
-- =====================================================

-- Shop ratings view
CREATE VIEW public.shop_ratings AS
SELECT
  shop_id,
  COUNT(*) as review_count,
  AVG(rating)::NUMERIC(3,2) as average_rating,
  COUNT(CASE WHEN rating = 5 THEN 1 END) as five_star,
  COUNT(CASE WHEN rating = 4 THEN 1 END) as four_star,
  COUNT(CASE WHEN rating = 3 THEN 1 END) as three_star,
  COUNT(CASE WHEN rating = 2 THEN 1 END) as two_star,
  COUNT(CASE WHEN rating = 1 THEN 1 END) as one_star
FROM public.reviews
GROUP BY shop_id;

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_repair_shops_updated_at BEFORE UPDATE ON public.repair_shops
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_service_requests_updated_at BEFORE UPDATE ON public.service_requests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_motorcycles_updated_at BEFORE UPDATE ON public.motorcycles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to search shops by location
CREATE OR REPLACE FUNCTION search_shops_near_location(
  lat DECIMAL,
  lng DECIMAL,
  radius_km INTEGER DEFAULT 50
)
RETURNS TABLE (
  id UUID,
  name TEXT,
  distance_km DECIMAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    rs.id,
    rs.name,
    (ST_Distance(
      rs.location::geography,
      ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography
    ) / 1000)::DECIMAL as distance_km
  FROM public.repair_shops rs
  WHERE rs.is_active = true
    AND ST_DWithin(
      rs.location::geography,
      ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography,
      radius_km * 1000
    )
  ORDER BY distance_km;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- SAMPLE DATA MIGRATION
-- =====================================================
-- You can use this to migrate your existing shops data
-- Replace with actual data or use the migration script

COMMENT ON TABLE public.repair_shops IS 'Motorcycle repair shops across EU';
COMMENT ON TABLE public.service_requests IS 'Service and repair requests from bikers to shops';
COMMENT ON TABLE public.appointments IS 'Scheduled appointments between bikers and shops';
COMMENT ON TABLE public.reviews IS 'User reviews and ratings for repair shops';
COMMENT ON TABLE public.favorites IS 'User favorite shops';
COMMENT ON TABLE public.motorcycles IS 'User registered motorcycles';
