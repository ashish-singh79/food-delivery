
// import razorpay from "../config/razorpay.js";
// import orderModel from "../models/Ordermodel.js";
// import userModel from "../models/user.model.js";
// import Razorpay from "razorpay";
// import crypto from "crypto";

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // place order + create razorpay order
// const placeOrder = async (req, res) => {
//   try {
//     const { items, amount, address } = req.body;
//     const userId = req.body.userId; // comes from auth middleware

//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "User not authorized",
//       });
//     }

//     if (!items || !amount || !address) {
//       return res.status(400).json({
//         success: false,
//         message: "Items, amount and address are required",
//       });
//     }

//     const newOrder = new orderModel({
//       userId,
//       items,
//       amount,
//       address,
//       payment: false,
//       status: "Food Processing",
//     });

//     const savedOrder = await newOrder.save();

//     const options = {
//       amount: amount * 100, // in paise
//       currency: "INR",
//       receipt: savedOrder._id.toString(),
//       notes: {
//         dbOrderId: savedOrder._id.toString(),
//         userId: userId.toString(),
//       },
//     };

//     const razorpayOrder = await razorpay.orders.create(options);

//     return res.status(200).json({
//       success: true,
//       message: "Order created successfully",
//       orderId: savedOrder._id,
//       razorpayOrder,
//       key: process.env.RAZORPAY_KEY_ID,
//       userId,
//     });
//   } catch (error) {
//     console.log("placeOrder error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error placing order",
//     });
//   }
// };

// // verify razorpay payment
// const verifyOrder = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       orderId,
//       userId,
//     } = req.body;

//     if (
//       !razorpay_order_id ||
//       !razorpay_payment_id ||
//       !razorpay_signature ||
//       !orderId
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing payment verification fields",
//       });
//     }

//     const body = `${razorpay_order_id}|${razorpay_payment_id}`;

//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(body)
//       .digest("hex");

//     if (expectedSignature === razorpay_signature) {
//       await orderModel.findByIdAndUpdate(orderId, {
//         payment: true,
//         status: "Order Placed",
//       });

//       if (userId) {
//         await userModel.findByIdAndUpdate(userId, { cartData: {} });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Payment verified successfully",
//       });
//     } else {
//       await orderModel.findByIdAndDelete(orderId);

//       return res.status(400).json({
//         success: false,
//         message: "Payment verification failed",
//       });
//     }
//   } catch (error) {
//     console.log("verifyOrder error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error verifying payment",
//     });
//   }
// };

// // user orders
// const userOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({ userId: req.body.userId });
//     return res.status(200).json({
//       success: true,
//       data: orders,
//     });
//   } catch (error) {
//     console.log("userOrders error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching user orders",
//     });
//   }
// };

// // list all orders
// const listOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({});
//     return res.status(200).json({
//       success: true,
//       data: orders,
//     });
//   } catch (error) {
//     console.log("listOrders error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching orders",
//     });
//   }
// };

// // update order status
// const updateStatus = async (req, res) => {
//   try {
//     await orderModel.findByIdAndUpdate(req.body.orderId, {
//       status: req.body.status,
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Status updated",
//     });
//   } catch (error) {
//     console.log("updateStatus error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error updating status",
//     });
//   }
// };

// export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };

// import orderModel from "../models/Ordermodel.js";
// import userModel from "../models/user.model.js";
// import crypto from "crypto";
// import razorpay from "../config/razorpay.js"; // ✅ IMPORTANT FIX

// // place order + create razorpay order
// const placeOrder = async (req, res) => {
//   try {
//     const { items, amount, address } = req.body;
//     const userId = req.body.userId;

//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "User not authorized",
//       });
//     }

//     if (!items || !amount || !address) {
//       return res.status(400).json({
//         success: false,
//         message: "Items, amount and address are required",
//       });
//     }

//     const newOrder = new orderModel({
//       userId,
//       items,
//       amount,
//       address,
//       payment: false,
//       status: "Food Processing",
//     });

//     const savedOrder = await newOrder.save();

//     const options = {
//       amount: Number(amount) * 100, // ✅ paise
//       currency: "INR",
//       receipt: savedOrder._id.toString(),
//       notes: {
//         dbOrderId: savedOrder._id.toString(),
//         userId: userId.toString(),
//       },
//     };

//     const razorpayOrder = await razorpay.orders.create(options);

//     return res.status(200).json({
//       success: true,
//       message: "Order created successfully",
//       orderId: savedOrder._id,
//       razorpayOrder,
//       key: process.env.RAZORPAY_KEY_ID,
//       userId,
//     });
//   } catch (error) {
//     console.log("placeOrder error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error placing order",
//     });
//   }
// };

// // verify razorpay payment
// const verifyOrder = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       orderId,
//       userId,
//     } = req.body;

//     if (
//       !razorpay_order_id ||
//       !razorpay_payment_id ||
//       !razorpay_signature ||
//       !orderId
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing payment fields",
//       });
//     }

//     const body = `${razorpay_order_id}|${razorpay_payment_id}`;

//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(body)
//       .digest("hex");

//     if (expectedSignature === razorpay_signature) {
//       await orderModel.findByIdAndUpdate(orderId, {
//         payment: true,
//         status: "Order Placed",
//       });

//       if (userId) {
//         await userModel.findByIdAndUpdate(userId, { cartData: {} });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Payment verified successfully",
//       });
//     } else {
//       await orderModel.findByIdAndDelete(orderId);

//       return res.status(400).json({
//         success: false,
//         message: "Payment verification failed",
//       });
//     }
//   } catch (error) {
//     console.log("verifyOrder error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error verifying payment",
//     });
//   }
// };

// // user orders
// const userOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({ userId: req.body.userId });

//     return res.status(200).json({
//       success: true,
//       data: orders,
//     });
//   } catch (error) {
//     console.log("userOrders error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching user orders",
//     });
//   }
// };

// // list all orders
// const listOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({});

//     return res.status(200).json({
//       success: true,
//       data: orders,
//     });
//   } catch (error) {
//     console.log("listOrders error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching orders",
//     });
//   }
// };

// // update order status
// const updateStatus = async (req, res) => {
//   try {
//     await orderModel.findByIdAndUpdate(req.body.orderId, {
//       status: req.body.status,
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Status updated",
//     });
//   } catch (error) {
//     console.log("updateStatus error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error updating status",
//     });
//   }
// };

// export {
//   placeOrder,
//   verifyOrder,
//   userOrders,
//   listOrders,
//   updateStatus,
// };




import orderModel from "../models/Ordermodel.js";
import userModel from "../models/user.model.js";
import crypto from "crypto";
import razorpay from "../config/razorpay.js";

// place order + create razorpay order
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.body.userId;

    console.log("REQ BODY:", req.body); // 🔥 DEBUG

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authorized",
      });
    }

    if (!items || !amount || !address) {
      return res.status(400).json({
        success: false,
        message: "Items, amount and address are required",
      });
    }

    const newOrder = new orderModel({
      userId,
      items,
      amount,
      address,
      payment: false,
      status: "Food Processing",
    });

    const savedOrder = await newOrder.save();

    const options = {
      amount: Math.round(Number(amount) * 100), // ✅ SAFE FIX
      currency: "INR",
      receipt: savedOrder._id.toString(),
      notes: {
        dbOrderId: savedOrder._id.toString(),
        userId: userId.toString(),
      },
    };

    console.log("RAZORPAY OPTIONS:", options); // 🔥 DEBUG

    let razorpayOrder;

    try {
      razorpayOrder = await razorpay.orders.create(options);
    } catch (razorpayError) {
      console.log("RAZORPAY ERROR:", razorpayError); // 🔥 REAL ERROR

      return res.status(500).json({
        success: false,
        message: "Razorpay order creation failed",
        error: razorpayError.message,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order created successfully",
      orderId: savedOrder._id,
      razorpayOrder,
      key: process.env.RAZORPAY_KEY_ID,
      userId,
    });

  } catch (error) {
    console.log("placeOrder error:", error);

    return res.status(500).json({
      success: false,
      message: "Error placing order",
      error: error.message,
    });
  }
};

// verify razorpay payment
const verifyOrder = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
      userId,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !orderId
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing payment fields",
      });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
        status: "Order Placed",
      });

      if (userId) {
        await userModel.findByIdAndUpdate(userId, { cartData: {} });
      }

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
      });
    } else {
      await orderModel.findByIdAndDelete(orderId);

      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }
  } catch (error) {
    console.log("verifyOrder error:", error);

    return res.status(500).json({
      success: false,
      message: "Error verifying payment",
      error: error.message,
    });
  }
};

// user orders
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId });

    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log("userOrders error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching user orders",
      error: error.message,
    });
  }
};

// list all orders
const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});

    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log("listOrders error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching orders",
      error: error.message,
    });
  }
};

// update order status
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });

    return res.status(200).json({
      success: true,
      message: "Status updated",
    });
  } catch (error) {
    console.log("updateStatus error:", error);

    return res.status(500).json({
      success: false,
      message: "Error updating status",
      error: error.message,
    });
  }
};

export {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
};