import React from "react";
import "./PopularProduct.scss";
import productImg from "../../../../assets/images/product.png";
import ProductCard from "../../../ui/productCard/ProductCard";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { getAllProduct } from "../../../../toolkit/productSlice";

const PopularProduct = () => {
  const { product } = useSelector((s) => s.domikRed);

  const uchi = useDispatch();

  async function getProduct() {
    let res = await axios.get(
      `https://api-crud.elcho.dev/api/v1/3c18a-2bbe2-8b873/domik`
    );
    let { data } = res.data;
    uchi(getAllProduct(data));
  }

  // const product = [
  //   {
  //     image:
  //       "https://cf.bstatic.com/xdata/images/hotel/square600/354339690.webp?k=1a87b563dee158d5d1a831c4983bd2401dc67a250d97fabb5e835c3060f51b35&o=",
  //     title: "Ozernaya",
  //     price: "29000",
  //     people: "8",
  //   },
  // ];

  useEffect(() => {
    getProduct();
  }, []);
  return (
    <div id="popular">
      <div className="container">
        <h1>Популярное в каталоге</h1>
        <div className="popular">
          {product.map((el) => (
            <ProductCard el={el} key={el._id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularProduct;
