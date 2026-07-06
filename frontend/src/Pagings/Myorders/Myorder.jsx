import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Myorders = () => {
  const [orders, setOrders] = useState([]);
  const url = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        `${url}/api/order/userorders`,
        {},
        {
          headers: { token },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Failed to fetch orders");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error fetching orders");
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="mt-4 min-h-screen px-4 py-2 md:px-10 bg-white dark:bg-slate-900 transition-colors duration-300">
      <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-gray-700 dark:text-gray-300">No orders found.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order, index) => (
            <div
              key={order._id || index}
              className="rounded-3xl bg-white dark:bg-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-6 md:p-8"
            >
              <div className="rounded-2xl bg-slate-700 px-6 py-6 text-white">
                <p className="text-lg font-semibold break-all">
                  Order ID: {order._id}
                </p>

                <div className="mt-4 space-y-3 text-base">
                  <p>
                    <span className="font-medium">Total Amount:</span> ₹
                    {order.amount}
                  </p>
                  <p>
                    <span className="font-medium">Status:</span> {order.status}
                  </p>
                  <p>
                    <span className="font-medium">Payment:</span>{" "}
                    {order.payment ? "Paid" : "Pending"}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="font-medium text-lg">Items:</p>

                  <div className="mt-4 flex flex-col gap-4">
                    {order.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 rounded-xl bg-slate-600 px-4 py-3"
                      >
                        <img
                          src={item.image || "https://via.placeholder.com/80"}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />

                        <div className="flex flex-col">
                          <p className="text-base font-medium">{item.name}</p>
                          <p className="text-sm text-gray-200">
                            Quantity: {item.quantity}
                          </p>

                          {item.price && (
                            <p className="text-sm text-gray-200">
                              Price: ₹{item.price}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Myorders;