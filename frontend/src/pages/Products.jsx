import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Products = () => {
  const products = useSelector((state) => state.productReducer.products);
//   console.log(products);

  const renderProducts = products.map((product) => {
    return (
      <div key={product.id} className="group w-1/4 h-40 relative ">
            
            <img className="w-full h-80 object-cover rounded-2xl" src={product.image} alt="" />

            <div className="btn flex absolute z-10 -bottom-35 right-5 gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="px-3 py-1.5 bg-transparent backdrop-blur-lg text-white border border-neutral-400 hover:bg-black rounded-3xl text-sm">
                        ADD TO CART
                  </button>
                  <Link to={`/product-det/${product.id}`}>
                        <button className="px-3 py-1.5 bg-transparent backdrop-blur-lg text-white border border-neutral-400 hover:bg-black rounded-3xl text-sm">
                              BUY NOW
                        </button>
                  </Link>
            </div>

            <div className="px-5 mt-2">
                  <h1 className="font-bold text-xl">{product.category}</h1>
                  <h2 className="font-semibold text-lg text-neutral-500 tracking-wider">${product.price}</h2>
            </div>
      </div>
    );
  });

  return (
    <>
      <div className="flex flex-wrap w-full py-10 px-20 gap-5">

        {renderProducts}
      </div>
    </>
  );
};

export default Products;
