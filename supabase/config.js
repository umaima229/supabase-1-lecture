
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://mmxjqpcmjjxwsvdmbjay.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1teGpxcGNtamp4d3N2ZG1iamF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MzEwODgsImV4cCI6MjA4MDQwNzA4OH0._Kz1TzotQG7cdadcCEouRSfsEAMqf16Nf7of62nh0yo'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase