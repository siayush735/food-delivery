export default function RestaurantDetails({ restaurant, goBack }) {
  return (
    <div className="p-5">
      <button onClick={goBack} className="mb-4">⬅ Back</button>

      <img src={restaurant.image} className="w-80 h-60 object-cover rounded-xl" />
      <h1 className="text-2xl font-bold mt-3">{restaurant.name}</h1>

      <h2 className="mt-4 font-semibold">Menu</h2>
      {restaurant.menu.map(item => (
        <div key={item.id} className="flex justify-between border-b py-2">
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}
    </div>
  );
}