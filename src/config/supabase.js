import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdqYXFnZW9zZGRpbW5ncGJtdmRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NDczNjcsImV4cCI6MjA3NjEyMzM2N30.oxGtFMOjk9zV8TPFBgliC-vej4Xo21jfP-tBmgGoDRM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
