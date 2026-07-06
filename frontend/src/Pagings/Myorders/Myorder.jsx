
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
    <div className="mt-24 px-4 md:px-10">
      <h2 className="mb-6 text-3xl font-bold">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-600">No orders found.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order, index) => (
            <div
              key={order._id || index}
              className="rounded-lg border p-4 shadow-sm"
            >
              <p className="font-semibold">Order ID: {order._id}</p>
              <p>Total Amount: ₹{order.amount}</p>
              <p>Status: {order.status}</p>
              <p>Payment: {order.payment ? "Paid" : "Pending"}</p>

              <div className="mt-3">
                <p className="font-medium">Items:</p>
                <ul className="list-disc pl-6">
                  {order.items.map((item, i) => (
                    <li key={i}>
                      {item.name} x {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Myorders;