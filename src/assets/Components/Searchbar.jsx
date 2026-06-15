import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Searchbar() {
  const [input, setInput] = useState("");
  const [searchParams , setSearchParams] = useSearchParams();

  const handleSearch = () => {
    if (input.trim()) {
      setSearchParams({ city: input });
    }
  };

  return (
    <div className="flex justify-center gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter city"
        className="border p-2 rounded"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>
    </div>
  );
}

export default Searchbar