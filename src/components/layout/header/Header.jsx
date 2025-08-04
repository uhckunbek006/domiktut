import React from "react";
import "./Header.scss";
import logo from "../../../assets/images/logo.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GoSearch } from "react-icons/go";
import { CiUser } from "react-icons/ci";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const Header = () => {
  const nav = useNavigate();

  const [input, setInput] = useState("");
  const [data, setData] = useState();
  // const [dataa, setDataa] = useState([]);

  const filtered = input
    ? data.filter((el) => el.title.toLowerCase().includes(input.toLowerCase()))
    : [];

  async function getTitle() {
    let res = await axios(
      `https://api-crud.elcho.dev/api/v1/3c18a-2bbe2-8b873/domik`
    );
    let { data } = res.data;
    setData(data);
  }

  useEffect(() => {
    getTitle();
  }, []);

  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header--logo">
            <img src={logo} alt="img" onClick={() => nav("/")} />
            <button>Каталог</button>
          </div>
          <div className="header--nav">
            <NavLink to={"/"}>Частые вопросы</NavLink>
            <NavLink to={"/"}>Сотрудничество</NavLink>
          </div>
          <div className="header--contact">
            <a onClick={() => nav("/auth")}>
              <CiUser />
            </a>
            <a onClick={() => nav("/admin")}>
              <MdOutlineAdminPanelSettings />
            </a>
            <a onClick={() => nav("/favorite")}>
              <CiHeart />
            </a>
            <a href="#">
              <GoSearch onClick={() => addInput()} />
              <input
                type="text"
                placeholder="Поиск по названию"
                onChange={(e) => setInput(e.target.value)}
              />
            </a>
          </div>
          <div className="header--block">
            {filtered.map((el, idx) => (
              <div className="header--block__modal" key={idx}>
                <h1>{el.title}</h1>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
