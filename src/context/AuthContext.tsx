import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "distributor" | "pharmacy";
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string, role: User["role"]) => Promise<boolean>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session on load
        const storedUser = localStorage.getItem("tog_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                // ACCEPT ANY CREDENTIALS FOR DEMO PURPOSES IF NO ACCOUNT FOUND
                // In a real app, we would validate against a database.
                // For this "mock" fully working app, we will simulate a successful login 
                // if the user exists in "tog_users" array in localStorage OR if it's the demo admin.

                const storedUsers = JSON.parse(localStorage.getItem("tog_users") || "[]");
                const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);

                if (foundUser) {
                    const userData = { id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role };
                    setUser(userData);
                    localStorage.setItem("tog_user", JSON.stringify(userData));
                    resolve(true);
                    return;
                }

                // Hardcoded demo user fallback
                if (email === "demo@tog.com" && password === "demo123") {
                    const demoUser: User = {
                        id: "1",
                        name: "Demo Admin",
                        email: "demo@tog.com",
                        role: "admin",
                    };
                    setUser(demoUser);
                    localStorage.setItem("tog_user", JSON.stringify(demoUser));
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 800);
        });
    };

    const signup = async (name: string, email: string, password: string, role: User["role"]): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = { id: Date.now().toString(), name, email, password, role };
                const storedUsers = JSON.parse(localStorage.getItem("tog_users") || "[]");

                // Check if user already exists
                if (storedUsers.some((u: any) => u.email === email)) {
                    resolve(false);
                    return;
                }

                storedUsers.push(newUser);
                localStorage.setItem("tog_users", JSON.stringify(storedUsers));

                // Auto login after signup
                const userData = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
                setUser(userData);
                localStorage.setItem("tog_user", JSON.stringify(userData));

                resolve(true);
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("tog_user");
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
