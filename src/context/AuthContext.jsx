import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  // Load user when page refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if(savedUser){
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // REGISTER FUNCTION
  const register = (name, email, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    const exists = users.find(u => u.email === email);
    if(exists){
      alert("User already exists");
      return false;
    }

    const newUser = {
      name,
      email,
      password,
      role: "user"
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    return true;
  };

  // LOGIN FUNCTION
  const login = (email, password) => {

    // ADMIN LOGIN
    if(email === "admin@gmail.com" && password === "1234") {

      const admin = {
        name: "Admin",
        role: "admin"
      };

      setUser(admin);
      localStorage.setItem("currentUser", JSON.stringify(admin));

      return true;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      u => u.email === email && u.password === password
    );

    if(foundUser){
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }

    return false;
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
