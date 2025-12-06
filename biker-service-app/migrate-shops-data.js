// Migration script to import existing shop data from motorcycle-directory.html to Supabase
// Run this after setting up your .env file with Supabase credentials

import { createClient } from '@supabase/supabase-js';

// Your Supabase credentials (or import from .env)
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

const supabase = createClient(supabaseUrl, supabaseKey);

// Sample shops data from the original HTML file
const shopsData = [
  {
    name: "MotoTech Berlin",
    country: "Germany",
    city: "Berlin",
    address: "Hauptstraße 123, 10115 Berlin",
    phone: "+49 30 12345678",
    email: "info@mototech-berlin.de",
    website: "https://mototech-berlin.de",
    latitude: 52.5200,
    longitude: 13.4050,
    services: ["General Repair", "Engine Overhaul", "Tire Service", "Electrical", "Custom Paint"],
    brands: ["BMW", "Ducati", "Honda", "Yamaha"],
    certifications: ["TÜV Certified", "BMW Authorized"],
    business_hours: {
      monday: "8:00-18:00",
      tuesday: "8:00-18:00",
      wednesday: "8:00-18:00",
      thursday: "8:00-18:00",
      friday: "8:00-18:00",
      saturday: "9:00-14:00",
      sunday: "Closed"
    },
    price_range: "€€€",
    description: "Professional motorcycle repair and maintenance service in the heart of Berlin. Specialized in BMW and Ducati motorcycles with TÜV certification.",
    is_active: true
  },
  {
    name: "Paris Moto Service",
    country: "France",
    city: "Paris",
    address: "15 Rue de la République, 75011 Paris",
    phone: "+33 1 23456789",
    email: "contact@parismoto.fr",
    website: "https://parismoto.fr",
    latitude: 48.8566,
    longitude: 2.3522,
    services: ["General Repair", "Suspension", "Brake Service", "Oil Change", "Inspection"],
    brands: ["Kawasaki", "Suzuki", "Triumph", "Harley-Davidson"],
    certifications: ["ISO 9001"],
    business_hours: {
      monday: "9:00-19:00",
      tuesday: "9:00-19:00",
      wednesday: "9:00-19:00",
      thursday: "9:00-19:00",
      friday: "9:00-19:00",
      saturday: "9:00-19:00",
      sunday: "Closed"
    },
    price_range: "€€",
    description: "Your trusted motorcycle service center in Paris. Expert mechanics with over 15 years of experience.",
    is_active: true
  },
  {
    name: "Milano Motorcycles",
    country: "Italy",
    city: "Milan",
    address: "Via Roma 45, 20121 Milano",
    phone: "+39 02 1234567",
    email: "info@milanomotorcycles.it",
    website: "https://milanomotorcycles.it",
    latitude: 45.4642,
    longitude: 9.1900,
    services: ["General Repair", "Performance Tuning", "Racing Prep", "Tire Service", "Parts Sales"],
    brands: ["Ducati", "Aprilia", "MV Agusta", "KTM"],
    certifications: ["Ducati Authorized", "Aprilia Specialist"],
    business_hours: {
      monday: "8:30-18:30",
      tuesday: "8:30-18:30",
      wednesday: "8:30-18:30",
      thursday: "8:30-18:30",
      friday: "8:30-18:30",
      saturday: "9:00-13:00",
      sunday: "Closed"
    },
    price_range: "€€€€",
    description: "Premium Italian motorcycle service center. Authorized dealer for Ducati and Aprilia. Specializing in performance tuning and racing preparation.",
    is_active: true
  },
  {
    name: "Amsterdam Bike Workshop",
    country: "Netherlands",
    city: "Amsterdam",
    address: "Prinsengracht 234, 1016 HG Amsterdam",
    phone: "+31 20 1234567",
    email: "service@amsterdambikelab.nl",
    website: "https://amsterdambikelab.nl",
    latitude: 52.3676,
    longitude: 4.9041,
    services: ["General Repair", "Electrical", "Welding", "Custom Work", "Restoration"],
    brands: ["BMW", "Honda", "Yamaha", "Royal Enfield"],
    certifications: ["Master Mechanic Certified"],
    business_hours: {
      monday: "Closed",
      tuesday: "10:00-18:00",
      wednesday: "10:00-18:00",
      thursday: "10:00-18:00",
      friday: "10:00-18:00",
      saturday: "10:00-18:00",
      sunday: "Closed"
    },
    price_range: "€€",
    description: "Independent motorcycle workshop in Amsterdam. We specialize in custom builds and classic bike restoration.",
    is_active: true
  },
  {
    name: "Barcelona Moto Garage",
    country: "Spain",
    city: "Barcelona",
    address: "Carrer de Aragón 89, 08015 Barcelona",
    phone: "+34 93 1234567",
    email: "hola@bcnmoto.es",
    website: "https://bcnmoto.es",
    latitude: 41.3851,
    longitude: 2.1734,
    services: ["General Repair", "Tire Service", "Oil Change", "Brake Service", "Chain Service"],
    brands: ["Honda", "Yamaha", "Suzuki", "Kawasaki"],
    certifications: ["Honda Authorized"],
    business_hours: {
      monday: "9:00-14:00, 16:00-20:00",
      tuesday: "9:00-14:00, 16:00-20:00",
      wednesday: "9:00-14:00, 16:00-20:00",
      thursday: "9:00-14:00, 16:00-20:00",
      friday: "9:00-14:00, 16:00-20:00",
      saturday: "Closed",
      sunday: "Closed"
    },
    price_range: "€",
    description: "Affordable and reliable motorcycle service in Barcelona. Honda authorized service center with competitive prices.",
    is_active: true
  }
];

async function migrateShops() {
  console.log('Starting shop data migration to Supabase...\n');

  let successCount = 0;
  let errorCount = 0;

  for (const shop of shopsData) {
    try {
      // Insert shop data
      const { data, error } = await supabase
        .from('repair_shops')
        .insert(shop)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error inserting ${shop.name}:`, error.message);
        errorCount++;
      } else {
        console.log(`✅ Successfully migrated: ${shop.name}`);
        successCount++;

        // Add location data
        const { error: locationError } = await supabase
          .from('repair_shops')
          .update({
            location: `POINT(${shop.longitude} ${shop.latitude})`
          })
          .eq('id', data.id);

        if (locationError) {
          console.warn(`⚠️  Could not set location for ${shop.name}`);
        }
      }
    } catch (err) {
      console.error(`❌ Error processing ${shop.name}:`, err.message);
      errorCount++;
    }
  }

  console.log('\n=== Migration Complete ===');
  console.log(`✅ Successful: ${successCount}`);
  console.log(`❌ Failed: ${errorCount}`);
  console.log(`📊 Total: ${shopsData.length}`);
}

// Run migration
migrateShops().catch(console.error);
