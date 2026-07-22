import { supabase } from "./superbase";

export const getJobs = async () => {
  return supabase.from('jobs').select('*');
};