'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Limit } from "./component/Limit/page";


export default function Page() {
  const [limit, setLimit] = useState(10);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // Fetch data whenever limit changes
    const fetchData = async () => {
      const res = await fetch(`https://dummyjson.com/products?limit=${limit}`, {
        cache: "no-store",
      });
      const data = await res.json();
      setBlogs(data.products);
    };

    fetchData();
  }, [limit]);

  return (
    <div className="container mx-auto items-center">
      <div className="flex items-center justify-center p-5">
        <input
          type="text"
          placeholder="Search here"
          className="w-3xl bg-white h-16 p-4 text-black rounded-l-lg"
        />
        <Limit limit={limit} setLimit={setLimit} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
        {blogs.map((blog) => (
          <Link
            href={`/products/${blog.id}`}
            key={blog.id}
            className="text-center bg-white rounded-2xl p-4 shadow-lg cursor-pointer hover:scale-105 transition"
          >
            <div className="relative w-full h-64">
              <Image
                src={blog.thumbnail}
                alt={blog.title}
                fill
                className="object-cover rounded-xl"
              />
            </div>
            <p className="text-black font-semibold mt-3">{blog.title}</p>
            <p className="text-black font-light">{blog.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
