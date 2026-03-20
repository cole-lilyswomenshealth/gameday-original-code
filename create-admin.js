// Simple script to create an admin user in Supabase
// Run with: node create-admin.js

const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('Debug - URL:', supabaseUrl ? 'Found' : 'Missing');
console.log('Debug - Key:', supabaseServiceKey ? 'Found' : 'Missing');

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdminUser() {
  try {
    console.log('🔍 Testing Supabase connection...');
    
    // First, test the connection by listing tables
    const { data: tables, error: tablesError } = await supabase
      .from('users')
      .select('count')
      .limit(0);
    
    if (tablesError) {
      console.error('❌ Cannot connect to Supabase:', tablesError.message);
      console.log('');
      console.log('Please check:');
      console.log('1. Your Supabase project is active');
      console.log('2. The service role key is correct');
      console.log('3. The users table exists in your database');
      return;
    }
    
    console.log('✅ Connected to Supabase');
    console.log('');

    // Admin user details
    const email = 'coletashcraft@gmail.com';
    const password = '629022914Ca$';
    const firstName = 'Cole';
    const lastName = 'Tashcraft';

    console.log('🔐 Creating admin user...');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('');

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    const { data, error } = await supabase
      .from('users')
      .insert({
        email: email.toLowerCase(),
        first_name: firstName,
        last_name: lastName,
        password_hash: passwordHash,
        role: 'super_admin',
        is_active: true,
        session_version: 1,
      })
      .select()
      .single();

    if (error) {
      if (error.message.includes('duplicate')) {
        console.log('⚠️  User already exists!');
        console.log('');
        console.log('Try logging in with:');
        console.log('Email:', email);
        console.log('Password:', password);
      } else {
        console.error('❌ Error creating user:', error.message);
        console.error('Full error:', error);
      }
      return;
    }

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('Login credentials:');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('');
    console.log('⚠️  Please change the password after first login!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  }
}

createAdminUser();
