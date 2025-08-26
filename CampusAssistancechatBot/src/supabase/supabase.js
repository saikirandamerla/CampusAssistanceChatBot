import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://anzvgodjlbigclnxcxmf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFuenZnb2RqbGJpZ2NsbnhjeG1mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5ODcwNzUsImV4cCI6MjA3MDU2MzA3NX0.gL3glf-ItlgxDXwPPEE5zDcQf1YLiG5mbEULjFoirNU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default supabase
