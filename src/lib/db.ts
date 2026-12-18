import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/database.types";

const supabaseUrl = "https://tywqedhilcqpooyppsve.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_TOKEN;
const supabase = createClient<Database>(supabaseUrl, supabaseKey);

export default supabase;
