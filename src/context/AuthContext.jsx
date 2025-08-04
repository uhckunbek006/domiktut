import { createUserWithEmailAndPassword } from "firebase/auth";
import React from "react";
import { useContext } from "react";
import { createContext } from "react";
import { auth } from "../fireBase";

export const authContext = createContext();
export const useAuth = () => useContext(authContext);
const AuthContext = ({ children }) => {
  function register(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }
  return (
    <authContext.Provider value={{ register }}>{children}</authContext.Provider>
  );
};

export default AuthContext;
