export const restaurants = [
  {
    id: 1,
    name: "Spicy Hub",
    image: "https://media.istockphoto.com/id/1613974628/photo/food.webp?a=1&b=1&s=612x612&w=0&k=20&c=MzZ9NyRNJwhG5CXvp48I-9sXH8_WDkeGLOW1Bbsvf3o=",
    rating: 4.3,
    cuisine: "Indian",
    location: "Delhi",
    menu: [
      { id: 1, name: "Paneer Butter Masala", price: 250 },
      { id: 2, name: "Butter Naan", price: 40 },
      { id: 3, name: "Dal Makhani", price: 180 },
      { id: 4, name: "Jeera Rice", price: 120 }
    ]
  },
  {
    id: 2,
    name: "Pizza Corner",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGl6emF8ZW58MHx8MHx8fDA%3D",
    rating: 4.1,
    cuisine: "Italian",
    location: "Mumbai",
    menu: [
      { id: 1, name: "Margherita", price: 199 },
      { id: 2, name: "Farmhouse Pizza", price: 299 },
      { id: 3, name: "Garlic Bread", price: 129 }
    ]
  },
  {
    id: 3,
    name: "Burger Town",
    image: "https://plus.unsplash.com/premium_photo-1675252369719-dd52bc69c3df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmFzdCUyMGZvb2R8ZW58MHx8MHx8fDA%3D",
    rating: 4.0,
    cuisine: "Fast Food",
    location: "Bangalore",
    menu: [
      { id: 1, name: "Veg Burger", price: 99 },
      { id: 2, name: "Cheese Burger", price: 149 },
      { id: 3, name: "Fries", price: 79 }
    ]
  },
  {
    id: 4,
    name: "South Spice",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c291dGglMjBpbmRpYW4lMjBmb29kfGVufDB8fDB8fHww",
    rating: 4.5,
    cuisine: "South Indian",
    location: "Chennai",
    menu: [
      { id: 1, name: "Masala Dosa", price: 120 },
      { id: 2, name: "Idli Sambar", price: 80 },
      { id: 3, name: "Vada", price: 60 }
    ]
  },
  {
    id: 5,
    name: "Chinese Wok",
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hpbmVzZSUyMGZvb2R8ZW58MHx8MHx8fDA%3D",
    rating: 4.2,
    cuisine: "Chinese",
    location: "Kolkata",
    menu: [
      { id: 1, name: "Hakka Noodles", price: 180 },
      { id: 2, name: "Manchurian", price: 160 },
      { id: 3, name: "Fried Rice", price: 150 }
    ]
  },
  {
    id: 6,
    name: "Biryani House",
    image: "https://images.unsplash.com/photo-1697155406055-2db32d47ca07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4.6,
    cuisine: "Hyderabadi",
    location: "Hyderabad",
    menu: [
      { id: 1, name: "Chicken Biryani", price: 299 },
      { id: 2, name: "Veg Biryani", price: 199 },
      { id: 3, name: "Raita", price: 50 }
    ]
  },
  {
    id: 7,
    name: "Healthy Bowl",
    image: "https://plus.unsplash.com/premium_photo-1698867576489-6cbcca23ea76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhbHRoeSUyMGJvd2x8ZW58MHx8MHx8fDA%3D",
    rating: 4.4,
    cuisine: "Healthy",
    location: "Pune",
    menu: [
      { id: 1, name: "Quinoa Salad", price: 220 },
      { id: 2, name: "Fruit Bowl", price: 150 },
      { id: 3, name: "Smoothie", price: 130 }
    ]
  },
  {
    id: 8,
    name: "Tandoori Nights",
    image: "https://images.unsplash.com/photo-1705359573325-f2006d5e459f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFuZG9vcml8ZW58MHx8MHx8fDA%3D",
    rating: 4.3,
    cuisine: "North Indian",
    location: "Lucknow",
    menu: [
      { id: 1, name: "Tandoori Roti", price: 30 },
      { id: 2, name: "Paneer Tikka", price: 240 },
      { id: 3, name: "Chicken Tikka", price: 320 }
    ]
  },
  {
    id: 9,
    name: "Sweet Tooth",
    image: "https://images.unsplash.com/photo-1618411640026-24e40dcde1ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3dlZXQlMjB0b290aHxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4.7,
    cuisine: "Desserts",
    location: "Jaipur",
    menu: [
      { id: 1, name: "Chocolate Cake", price: 180 },
      { id: 2, name: "Brownie", price: 120 },
      { id: 3, name: "Ice Cream", price: 90 }
    ]
  },
  {
    id: 10,
    name: "Street Bites",
    image: "https://plus.unsplash.com/premium_photo-1730982218418-448f0d7bc8dd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.1,
    cuisine: "Street Food",
    location: "Delhi",
    menu: [
      { id: 1, name: "Pani Puri", price: 50 },
      { id: 2, name: "Chaat", price: 70 },
      { id: 3, name: "Samosa", price: 20 }
    ]
  }
];