import React from "react";
import Hero from "../components/Hero";
import Product_list from "../components/Product_list";
import GuideShop from "../components/GuideShop";
import Partners_page from "../components/Partners_page";

const Home = () => {
  return (
    <div>
      <Hero/>
      <GuideShop/>
      <Product_list/>
      <Partners_page/>
    </div>
  );
};

export default Home;
