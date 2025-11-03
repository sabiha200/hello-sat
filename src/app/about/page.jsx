// pages/about.js
import React from "react";
import Link from "next/link";
import sea from "../Image/sea.png";
import Image from "next/image";

export default async function About() {
 

  return (
    <div className="items-center px-80 ">
      <Image src={sea} alt="sea" className="w-4xl h-fit pb-3" />
      <div className="text-center items-center">
        <h1 className="text-3xl pb-3">About This Image</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam et,
          voluptates dolorum quos laboriosam ea laborum, aliquam ipsum odio
          vitae molestiae harum magnam velit? Fugit veniam illum distinctio
          molestiae nisi, ducimus natus doloremque repudiandae quaerat earum
          cumque tenetur eligendi magni incidunt ipsum exercitationem blanditiis
          maiores accusamus quisquam facere tempore. Temporibus facere,
          explicabo pariatur atque minus sequi ipsam itaque, eveniet assumenda
          cum nihil corporis ad sit laborum voluptas. Beatae nemo sunt velit
          eveniet magni, blanditiis delectus aliquam, ipsa exercitationem, sint
          nobis facere consectetur labore. Eligendi harum dolorum necessitatibus
          quod ullam animi reprehenderit ab, praesentium provident quia laborum
          blanditiis recusandae possimus maxime!
        </p>
        <Link href="/" className="text-amber-500 hover:text-red-200">Go back to Home</Link>
      </div>
    </div>
  );
}
