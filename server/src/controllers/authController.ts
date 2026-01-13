import { Request, Response } from 'express';
import { supabase, supabaseAdmin } from '../config/supabase';

// Login User
export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            return res.status(401).json({ error: error.message });
        }

        // Also fetch profile to get name/avatar/role
        // Also fetch profile to get name/avatar/role
        let { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

        // Self-healing: If profile is missing (e.g. registration failed partial), create it now
        if (!profile && data.user) {
            console.log('Profile missing for user, creating now:', data.user.id);
            const { data: newProfile, error: createError } = await supabaseAdmin
                .from('profiles')
                .insert([
                    {
                        id: data.user.id,
                        email: data.user.email,
                        name: data.user.email?.split('@')[0] || 'User',
                        role: 'user',
                        avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.user.id}`
                    }
                ])
                .select()
                .single();

            if (!createError && newProfile) {
                profile = newProfile;
            } else {
                console.error('Failed to auto-create profile:', createError);
            }
        }

        res.json({
            user: data.user,
            session: data.session,
            profile: profile || null
        });
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Register User
export const register = async (req: Request, res: Response) => {
    const { email, password, name, role = 'user' } = req.body;

    try {
        // 1. Sign up with Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { name, role },
                emailRedirectTo: 'http://localhost:4000' // Redirect to frontend after email confirmation
            }
        });

        if (authError) {
            return res.status(400).json({ error: authError.message });
        }

        if (!authData.user) {
            return res.status(400).json({ error: 'Registration failed' });
        }

        // 2. Create Profile record using admin client to bypass RLS
        const { error: profileError } = await supabaseAdmin
            .from('profiles')
            .insert([
                {
                    id: authData.user.id,
                    email: email,
                    name: name || email.split('@')[0],
                    role: role,
                    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${authData.user.id}`
                }
            ]);

        if (profileError) {
            console.error('Profile creation failed. Check SUPABASE_SERVICE_KEY or RLS policies.', profileError);
        } else {
            console.log('Profile created successfully for user:', authData.user.id);
        }

        if (profileError) {
            // If profile creation fails, we might want to warn or rollback (but rolled back auth is hard)
            console.error('Profile creation failed:', profileError);
            // Proceed but warn
        }

        res.status(201).json({
            message: 'Registration successful',
            user: authData.user,
            session: authData.session // Session might be null if email confirmation is enabled
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
