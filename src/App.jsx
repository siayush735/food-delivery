import { useState } from "react";
import Home from "./pages/Home";
import RestaurantDetails from "./pages/RestaurantDetails";

export default function App() {
  const [selected, setSelected] = useState(null);

  return selected ? (
    <RestaurantDetails 
      restaurant={selected} 
      goBack={() => setSelected(null)} 
    />
  ) : (
    <Home setSelected={setSelected} />
  );
}