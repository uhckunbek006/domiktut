import React from "react";
import "./ProductCard.scss";
import {
  FaBed,
  FaTableTennis,
  FaSpa,
  FaSwimmingPool,
  FaUser,
  FaHeart,
} from "react-icons/fa";
import { useDispatch } from "react-redux";
import { AddToFavorite } from "../../../toolkit/FavorivteSlice";
import { useSelector } from "react-redux";

const ProductCard = ({ el }) => {
  const uchi = useDispatch();
  const { favorite } = useSelector((s) => s.favReducer);

  function Heart(item) {
    console.log(item);

    uchi(AddToFavorite(item));
  }

  return (
    <div className="card">
      <div className="card__image">
        <img src={el.image} alt="Домик" />
        <div className="card__capacity">
          <FaUser /> до {el.people}
        </div>
        <button
          className="card__like"
          style={{
            color: favorite ? "red" : "none",
          }}
          onClick={() => Heart(el)}
        >
          <span><FaHeart /></span>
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
  );
};

export default ProductCard;
