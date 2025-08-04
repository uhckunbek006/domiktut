import React from "react";
import "./Request.scss";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input/input";

import requestImg from "../../../../assets/images/request.png";
import { useState } from "react";
import axios from "axios";

const Request = () => {
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState();
  const [message, setMessage] = useState("");
  const [text, setText] = useState(false);

  function TelegramBot() {
    if (
      name.trim().length <= 3 ||
      name.trim() === "" ||
      phone.trim() === "" ||
      message.trim() === ""
    ) {
      setText(true);
    } else {
      let my_id = `-1002601476417`;
      let token = `8143208141:AAEUArnz9vj1UQOjmojtAygo3ll78x5gyCE`;
      let api_key = `https://api.telegram.org/bot${token}/sendMessage`;
      let newUser = {
        chat_id: my_id,
        parse_mode: "html",
        text: `DOMIKTUT.KG:\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`,
      };
      axios.post(api_key, newUser);
      setName("");
      setPhone("");
      setMessage("");
      setText(false);
    }
  }

  return (
    <div
      id="request"
      style={{
        background: `url("${requestImg}") no-repeat top/cover`,
      }}
    >
      <div className="container">
        <div className="request">
          <h1>Хотите сдать дом?</h1>
          <p>
            Оставьте заявку и мы свяжемся <br /> с вами для уточнения деталей
          </p>
          <button onClick={() => setModal(true)}>Оставить заявку</button>
        </div>
      </div>
      {modal ? (
        <div className="div">
          <div className="div--block">
            <h1 onClick={() => setModal(!true)}>Отправить Заявку</h1>
            <div className="div--block__input">
              <h2>
                <em>Name...</em>
              </h2>
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
              />

              <h2
                style={{
                  opacity: text ? 1 : 0,
                }}
              >
                <i>запомните пустой поля</i>
              </h2>
            </div>
            <div className="div--block__input">
              <h2>
                <em>Phone Number...</em>
              </h2>
              <PhoneInput
                placeholder="+996"
                maxLength="9"
                country="KG"
                value={phone}
                onChange={(value) => setPhone(value)}
              />
              <h2
                style={{
                  opacity: text ? 1 : 0,
                }}
              >
                <i> запомните пустой поля</i>
              </h2>
            </div>

            <div className="div--block__input">
              <h2>
                <em>Message</em>
              </h2>
              <textarea
                placeholder="message..."
                onChange={(e) => setMessage(e.target.value)}
                value={message}
              ></textarea>
              <h2
                style={{
                  opacity: text ? 1 : 0,
                }}
              >
                <i> запомните пустой поля</i>
              </h2>
            </div>
            <button onClick={() => TelegramBot()}>Отправить</button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Request;
