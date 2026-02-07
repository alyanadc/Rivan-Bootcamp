import React, { useState, useEffect } from "react";
import axios from "axios";
import Loading from "./Loading";
import { useLocation } from "react-router-dom";
import { BASE_URL } from "../api/base";

const Product_list = () => {
  const [products, SetProducts] = useState([]);
  const [isLoading, SetLoading] = useState(true);
  const location = useLocation().pathname;

  const ProductData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/products/`);
      SetProducts(response.data);
      SetLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    ProductData();
  });

  if (isLoading) return <Loading />;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Products
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-y-8 gap-x-8 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {(location === "/" ? products.slice(0, 8) : products).map(
            (product) => (
              <div
                key={product.id}
                className="group relative rounded-xl  border-gray-200 shadow-md inset-shadow-2xs p-4">
                <img
                  alt={product.image}
                  src={`${BASE_URL}${product.image}`}
                  className="object-cover aspect-square w-full rounded-md bg-gray-200 group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4 flex justify-between font-bold uppercase">
                  <div className="flex flex-col gap-2">
                    <h3 className=" text-sm text-gray-700">
                      <a href="#">
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.product_name}
                      </a>
                    </h3>
                    <p className="uppercase mt-1 text-sm text-gray-600">brand</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-gray-900">
                      ${Number(product.product_price).toLocaleString("en-US")}
                    </p>
                    <button className="rounded-md bg-gray-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-800">
                      BUY
                    </button>
                  </div>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export default Product_list;
