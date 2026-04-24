import { useState } from "react";
import { restaurants } from "../data/restaurants";
import RestaurantCard from "../components/RestaurantCard";

export default function Home({ setSelected }) {
  const [search, setSearch] = useState("");

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5">
      <input
        type="text"
        placeholder="Search restaurants..."
        className="border p-2 w-full mb-4"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(r => (
          <RestaurantCard key={r.id} restaurant={r} onClick={setSelected} />
        ))}
      </div>
    </div>
  );
}