import RestCard from './RestCard';

const Restaurants = () => {
  const restaurants = [
    {
      id: 1,
      name: "Spice Garden",
      dishes: ["Paneer Tikka", "Dal Makhani", "Vegetable Biryani"],
      rating: 4.7,
      isVeg: true,
      working: true,
      imgUrl: "https://d2e1hu1ktur9ur.cloudfront.net/wp-content/uploads/2021/04/Indian-food.jpg"
    },
    {
      id: 2,
      name: "Bella Italia",
      dishes: ["Margherita Pizza", "Spaghetti Carbonara", "Chicken Parmesan"],
      discount: "Buy 1 Get 1 Free on Pastas",
      rating: 4.5,
      isVeg: false,
      working: true,
      imgUrl: "https://acfp.com/wp-content/uploads/2025/01/Anthonys-11-19-24_032-Edit-1-min.png"
    },
    {
      id: 3,
      name: "Dragon Wok",
      dishes: ["Kung Pao Chicken", "Vegetable Fried Rice", "Dim Sum Platter"],
      discount: "20% off",
      rating: 4.6,
      isVeg: false,
      working: true,
      imgUrl: "https://ca-times.brightspotcdn.com/dims4/default/83856da/2147483647/strip/true/crop/5964x3975+0+0/resize/2000x1333!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F4f%2F4d%2F55b7dd4642569ac6fe3f1b6b39fc%2F1186102-fo-0920-wangjia-review-cmh-11b.jpg"
    },
    {
      id: 4,
      name: "Burger Hub",
      dishes: ["Classic Cheeseburger", "Crispy Fries", "Chicken Nuggets"],
      discount: "Combo Meal at 10% off",
      rating: 4.3,
      isVeg: false,
      working: true,
      imgUrl: "https://media.fiveguys.com/us/2025/07/Classic-Combo.jpg"
    },
    {
      id: 5,
      name: "Taco Fiesta",
      dishes: ["Beef Tacos", "Chicken Burrito", "Veggie Enchiladas"],
      discount: "Free Nachos with orders above $30",
      rating: 4.4,
      isVeg: false,
      working: true,
      imgUrl: "https://www.pericosmexicanrestaurant.com/uploads/1/3/9/1/13914446/2299712_orig.jpg"
    },
    {
      id: 6,
      name: "Sushi Sakura",
      dishes: ["California Roll", "Spicy Tuna Roll", "Salmon Nigiri", "Tempura Shrimp Roll"],
      discount: "10% off on sushi platters",
      rating: 4.8,
      isVeg: false,
      working: true,
      imgUrl: "https://static.vecteezy.com/system/resources/previews/070/144/119/non_2x/closeup-of-a-delicious-assortment-of-sushi-and-sashimi-on-a-black-plate-photo.jpeg"
    }
  ];

  return (
    <div className='min-h-screen bg-[#fefefe] py-12 px-4 sm:px-6 lg:px-16'>
      <h3 className='text-4xl sm:text-5xl font-bold text-[#4a3728] text-center mb-12'>
        Featured Restaurants
      </h3>
            <div className="h-16 sm:h-20 lg:h-20" />

      <div className='grid gap-18 sm:gap-10  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3'>
        {restaurants.map((restaurant) => (
          <RestCard
            key={restaurant.id}
            name={restaurant.name}
            rating={restaurant.rating}
            dishes={restaurant.dishes}
            discount={restaurant.discount}
            isVeg={restaurant.isVeg}
            imgUrl={restaurant.imgUrl}
          />
          
        )
        )}
      </div>
    </div>
  )
}

export default Restaurants;
