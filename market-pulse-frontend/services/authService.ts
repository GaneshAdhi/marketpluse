import type { User } from '../types';

/**
 * Simulates a login API call.
 * @param email The user's email.
 * @param pass The user's password.
 * @returns A promise that resolves to a User object on success.
 * @throws An error if login fails.
 */
export const login = async (email: string, pass: string): Promise<User> => {
    console.log(`Attempting login for ${email}...`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real app, you would validate credentials against a backend.
    // For this demo, any non-empty email and password will work.
    if (email && pass) {
        console.log("Login successful");
        return { name: 'Demo User', email };
    } else {
        console.error("Login failed: email or password missing");
        throw new Error('Invalid email or password.');
    }
};
