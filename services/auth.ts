const API_BASE_URL = 'http://localhost:3000/api';

export interface AuthResponse {
    user: any;
    session?: any; // Add session
    token?: string; // session access_token
    error?: string;
    profile?: any;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Login failed');
        return data; // Expecting { user, session, profile }
    } catch (error: any) {
        throw new Error(error.message);
    }
};

export const register = async (email: string, password: string, name: string): Promise<AuthResponse> => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Registration failed');
        return data;
    } catch (error: any) {
        throw new Error(error.message);
    }
};
