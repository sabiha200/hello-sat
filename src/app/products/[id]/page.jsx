// pages/about.js
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default async function products({params}) {
  const {id} = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();
    console.log("Product data:", product);
  console.log(res)

  return (
    <div className="items-center px-80 ">
      <div className="flex justify-center items-center">
        <Image src={product.thumbnail} width={400} height={200} alt= {product.title} className=" pb-3" />
      </div>
      <div className="text-center items-center">
        <h1 className="text-3xl pb-3">About This product</h1>
        <p>
          {product.description}
        </p>
        <Link href="/" className="text-amber-500 hover:text-red-200">Go back to Home</Link>
      </div>
    </div>
  );
}
