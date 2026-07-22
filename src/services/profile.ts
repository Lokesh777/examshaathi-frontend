import { supabase } from './superbase';

export const updateProfile = async (
  userId: string,
  payload: {
    full_name: string;
    phone: string | null;
    avatar_url?: string | null;
    profile_setup_complete?: boolean;
  }
) => {
  return supabase
    .from('profiles')
    .update(payload)
    .eq('id', userId);
};