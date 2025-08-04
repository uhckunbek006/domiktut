import React from "react";
import "./Favorite.scss";
import { useSelector } from "react-redux";
import { FaBed, FaSpa, FaSwimmingPool, FaTableTennis, FaUser } from "react-icons/fa";

const Favorite = () => {
  const { favorite } = useSelector((s) => s.favReducer);

  console.log(favorite, "favava");

  return (
    <div id="favorite">
      <div className="container">
        <div className="favorite">
          <div className="favorite--nav">
            {favorite.map((el, idx) => (
              <div className="card" key={idx}>
                <div className="card__image">
                  <img src={el.image} alt="Домик" />
                  <div className="card__capacity">
                    <FaUser /> до {el.people}
                  </div>
                  <button className="card__like" onClick={() => Heart(el)}>
                    <span>♡</span>
                  </button>
                </div>

                <div className="card__content">
                  <h2 className="card__title">{el.title}</h2>

                  <ul className="card__features">
                    <li>
                      <FaBed /> 5 спальных мест
                    </li>
                    <li>
                      <FaTableTennis /> Настольный теннис
                    </li>
                    <li>
                      <FaSpa /> Баня
                    </li>
                    <li>
                      <FaSwimmingPool /> Бассейн
                    </li>
                  </ul>

                  <div className="card__footer">
                    <span className="card__price">
                      от <strong>{el.price}₽</strong> / сутки
                    </span>
                    <a href="#" className="card__link">
                      Подробнее
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Favorite;
