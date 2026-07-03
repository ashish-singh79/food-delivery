// import { createContext, useEffect, useState } from "react";
// import { food_list } from "../assets/assets";


// export const StoreContext =  createContext(null)

// const StoreContextProvider = (props) => {

//     const [cartItems, setCartItems] = useState({});

//     const addTocart = (itemId) => {
//        if (!cartItems[itemId]) {
//         setCartItems((prev)=>({...prev,[itemId]:1 }))
//        }
//         else{
//             setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1 }))
//         }
//     }

//     const removeFromcart = (itemId) => {
//         setCartItems((prev) => ({...prev,[itemId]:prev[itemId]-1}))
//     }
//    const getTotalcartamount = ()=>{
//     let totalamount = 0;
//     for(const item in cartItems)
//     {
//         if(cartItems[item]>0){
//        let iteminfo = food_list.find((product)=>product._id === item);
//        totalamount +=iteminfo.price* cartItems[item];
//         }
//     }
//     return totalamount;
//    }

//     const contextValue = {
//         food_list,
//          cartItems,
//          setCartItems,
//          addTocart,
//          removeFromcart,
//          getTotalcartamount

//     }
//     return (
//         <StoreContext.Provider value={contextValue} >
//           {props.children}  
//         </StoreContext.Provider>
//     )
// }

// export  default StoreContextProvider;

import { createContext, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({});
    const [user, setUser] = useState(null); // 🔥 ADD THIS

    const addTocart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({
                ...prev,
                [itemId]: prev[itemId] + 1
            }));
        }
    };

    const removeFromcart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1
        }));
    };

    const getTotalcartamount = () => {
        let totalamount = 0;

        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let iteminfo = food_list.find(
                    (product) => product._id === item
                );
                totalamount += iteminfo.price * cartItems[item];
            }
        }
        return totalamount;
    };

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addTocart,
        removeFromcart,
        getTotalcartamount,
         user,
        setUser
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;