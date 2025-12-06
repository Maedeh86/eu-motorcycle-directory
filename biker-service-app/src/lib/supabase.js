import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper functions for common operations

// Auth helpers
export const authHelpers = {
  signUp: async (email, password, metadata = {}) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    });
    return { data, error };
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback);
  }
};

// Shop helpers
export const shopHelpers = {
  getAllShops: async () => {
    const { data, error } = await supabase
      .from('repair_shops')
      .select(`
        *,
        reviews:reviews(rating),
        favorites:favorites(user_id)
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  getShopById: async (shopId) => {
    const { data, error } = await supabase
      .from('repair_shops')
      .select(`
        *,
        reviews(*),
        shop_availability(*)
      `)
      .eq('id', shopId)
      .single();

    return { data, error };
  },

  searchShops: async (filters = {}) => {
    let query = supabase
      .from('repair_shops')
      .select('*')
      .eq('is_active', true);

    if (filters.country) {
      query = query.eq('country', filters.country);
    }

    if (filters.city) {
      query = query.ilike('city', `%${filters.city}%`);
    }

    if (filters.service) {
      query = query.contains('services', [filters.service]);
    }

    if (filters.brand) {
      query = query.contains('brands', [filters.brand]);
    }

    if (filters.searchTerm) {
      query = query.or(`name.ilike.%${filters.searchTerm}%,city.ilike.%${filters.searchTerm}%`);
    }

    const { data, error } = await query;
    return { data, error };
  }
};

// Review helpers
export const reviewHelpers = {
  getShopReviews: async (shopId) => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        user:user_profiles(full_name, avatar_url)
      `)
      .eq('shop_id', shopId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  createReview: async (review) => {
    const { data, error } = await supabase
      .from('reviews')
      .insert(review)
      .select()
      .single();

    return { data, error };
  },

  updateReview: async (reviewId, updates) => {
    const { data, error } = await supabase
      .from('reviews')
      .update(updates)
      .eq('id', reviewId)
      .select()
      .single();

    return { data, error };
  },

  deleteReview: async (reviewId) => {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId);

    return { error };
  }
};

// Service request helpers
export const serviceRequestHelpers = {
  createRequest: async (request) => {
    const { data, error } = await supabase
      .from('service_requests')
      .insert(request)
      .select()
      .single();

    return { data, error };
  },

  getUserRequests: async (userId) => {
    const { data, error } = await supabase
      .from('service_requests')
      .select(`
        *,
        shop:repair_shops(name, phone, email)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  updateRequestStatus: async (requestId, status, shopNotes = null) => {
    const updates = { status };
    if (shopNotes) updates.shop_notes = shopNotes;

    const { data, error } = await supabase
      .from('service_requests')
      .update(updates)
      .eq('id', requestId)
      .select()
      .single();

    return { data, error };
  }
};

// Appointment helpers
export const appointmentHelpers = {
  createAppointment: async (appointment) => {
    const { data, error } = await supabase
      .from('appointments')
      .insert(appointment)
      .select()
      .single();

    return { data, error };
  },

  getUserAppointments: async (userId) => {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        shop:repair_shops(name, address, phone)
      `)
      .eq('user_id', userId)
      .order('appointment_date', { ascending: true });

    return { data, error };
  },

  getShopAvailability: async (shopId, date) => {
    const dayOfWeek = new Date(date).getDay();

    const { data, error } = await supabase
      .from('shop_availability')
      .select('*')
      .eq('shop_id', shopId)
      .or(`day_of_week.eq.${dayOfWeek},date.eq.${date}`);

    return { data, error };
  },

  updateAppointmentStatus: async (appointmentId, status) => {
    const { data, error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', appointmentId)
      .select()
      .single();

    return { data, error };
  }
};

// Favorites helpers
export const favoriteHelpers = {
  getUserFavorites: async (userId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        shop:repair_shops(*)
      `)
      .eq('user_id', userId);

    return { data, error };
  },

  addFavorite: async (userId, shopId) => {
    const { data, error } = await supabase
      .from('favorites')
      .insert({ user_id: userId, shop_id: shopId })
      .select()
      .single();

    return { data, error };
  },

  removeFavorite: async (userId, shopId) => {
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('shop_id', shopId);

    return { error };
  },

  checkIsFavorite: async (userId, shopId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', userId)
      .eq('shop_id', shopId)
      .single();

    return { isFavorite: !!data, error };
  }
};

// User profile helpers
export const userProfileHelpers = {
  getProfile: async (userId) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();

    return { data, error };
  },

  updateProfile: async (userId, updates) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    return { data, error };
  }
};

// Motorcycle helpers
export const motorcycleHelpers = {
  getUserMotorcycles: async (userId) => {
    const { data, error } = await supabase
      .from('motorcycles')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  createMotorcycle: async (motorcycle) => {
    const { data, error } = await supabase
      .from('motorcycles')
      .insert(motorcycle)
      .select()
      .single();

    return { data, error };
  },

  updateMotorcycle: async (motorcycleId, updates) => {
    const { data, error } = await supabase
      .from('motorcycles')
      .update(updates)
      .eq('id', motorcycleId)
      .select()
      .single();

    return { data, error };
  },

  deleteMotorcycle: async (motorcycleId) => {
    const { error } = await supabase
      .from('motorcycles')
      .delete()
      .eq('id', motorcycleId);

    return { error };
  }
};
