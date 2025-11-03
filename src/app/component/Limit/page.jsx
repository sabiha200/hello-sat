import React from "react";

export const Limit = ({ limit, setLimit }) => {
  return (
    <select
      value={limit}
      onChange={(e) => setLimit(Number(e.target.value))}
      className="w-30 bg-white h-16 p-6 text-black rounded-r-lg"
    >
      <option value={10}>10</option>
      <option value={20}>20</option>
      <option value={30}>30</option>
      <option value={40}>40</option>
    </select>
  );
};
