import React from "react";
import "./Authentication.scss";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import { authContext, useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Authentication = () => {
  const { register } = useAuth(authContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const nav = useNavigate();

  const resetState = () => {
    setEmail("");
    setPassword("");
    nav("/");
  };
  const accRegister = async () => {
    await register(email, password);
    resetState();
  };
  return (
    <div className="auth">
      <div className="auth__container">
        <h2 className="auth__title">Добро пожаловать</h2>
        <div className="auth__form">
          <input
            type="email"
            placeholder="Email"
            className="auth__input"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <input
            type="password"
            placeholder="Password"
            className="auth__input"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button className="auth__btn auth__btn--login">Войти</button>
          <button
            className="auth__btn auth__btn--register"
            onClick={() => accRegister()}
          >
            Регистрация
          </button>
          <button className="auth__btn auth__btn--google">
            <FcGoogle size={20} />
            <span>Войти через Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
