function RestaurantCard({ restaurant, onClick }) {
  return (
    <div 
      onClick={() => onClick(restaurant)}
      className="bg-white rounded-xl shadow-md p-3 cursor-pointer hover:scale-105 transition"
    >
      <img src={restaurant.image} className="rounded-lg h-60 items-center w-full object-cover" />
      <h2 className="text-lg font-semibold mt-2">{restaurant.name}</h2>
      <p className="text-sm text-gray-500">{restaurant.cuisine}</p>
      <p className="text-green-600 font-bold">⭐ {restaurant.rating}</p>
    </div>
  );
}
export default RestaurantCard;