import React, { useContext, useRef, useEffect } from "react";
import { StoreContext } from "../../Contest/storecontacts";
import Fooditem from "../Fooditems/Fooditem";

const FoodDisplay = ({ category = "All", search = "" }) => {
  const { food_list = [] } = useContext(StoreContext);

  const sectionRef = useRef(null);

  const searchText = (search || "").trim().toLowerCase();

  const filteredFood = food_list.filter((item) => {
    const name = (item.name || "").toLowerCase();
    const itemCategory = item.category || "";

    const matchesCategory =
      category === "All" || itemCategory === category;

    const matchesSearch =
      searchText === "" || name.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  // Auto Scroll When Searching
  useEffect(() => {
    if (searchText && sectionRef.current) {
      sectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [searchText]);

  return (
    <div
      id="food-display"
      ref={sectionRef}
      className="mx-4 my-8 md:mx-8 lg:mx-12"
    >
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
        Top dishes near you
      </h2>
      
      <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4"> 
        {filteredFood.length > 0 ? (
          filteredFood.map((item) => (
            <Fooditem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center py-16">
            <p className="text-xl font-medium text-gray-500 dark:text-gray-400">
              No food found 😔
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;