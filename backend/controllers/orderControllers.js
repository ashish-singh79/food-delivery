



import orderModel from "../models/Ordermodel.js";
import userModel from "../models/user.model.js";
import crypto from "crypto";
import razorpay from "../config/razorpay.js";

/* =========================
   PLACE ORDER
========================= */
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.body.userId;


console.log("TYPE OF AMOUNT:", typeof amount);
console.log("AMOUNT VALUE:", amount);

    console.log("REQ BODY:", req.body);

    // ✅ validation
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authorized",
      });
    }

    if (!items || !address || amount === undefined || amount === null) {
      return res.status(400).json({
        success: false,
        message: "Items, amount and address are required",
      });
    }

    const cleanAmount = Number(amount);

    if (isNaN(cleanAmount) || cleanAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    // ✅ save order in DB first
    const newOrder = new orderModel({
      userId,
      items,
      amount: cleanAmount,
      address,
      payment: false,
      status: "Food Processing",
    });

    const savedOrder = await newOrder.save();

    // ✅ Razorpay options
    const options = {
      amount: Math.round(cleanAmount * 100),
      currency: "INR",
      receipt: savedOrder._id.toString(),
      notes: {
        dbOrderId: savedOrder._id.toString(),
        userId: userId.toString(),
      },
    };
     console.log("FINAL AMOUNT (paise):", options.amount);
    console.log("RAZORPAY OPTIONS:", options);

    let razorpayOrder;

    try {
      razorpayOrder = await razorpay.orders.create(options);
    } catch (err) {
      console.log(" FULL RAZORPAY ERROR OBJECT:", err);
      console.log(" err.message:", err?.message);
      console.log(" err.statusCode:", err?.statusCode);
      console.log(" err.error:", err?.error);
      console.log(" err.description:", err?.description);
      console.log(" err.field:", err?.field);
      console.log(" err.code:", err?.code);
      console.log(" JSON:", JSON.stringify(err, null, 2));

      return res.status(500).json({
        success: false,
        message: "Razorpay order creation failed",
          error: err?.description || err?.message || "Unknown Razorpay error",
        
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
      message: "Server error while placing order",
      error: error.message,
    });
  }
};

/* =========================
   VERIFY ORDER
========================= */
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
    }

    await orderModel.findByIdAndDelete(orderId);

    return res.status(400).json({
      success: false,
      message: "Payment verification failed",
    });

  } catch (error) {
    console.log("verifyOrder error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error in payment verification",
      error: error.message,
    });
  }
};

/* =========================
   USER ORDERS
========================= */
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

/* =========================
   LIST ORDERS
========================= */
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

/* =========================
   UPDATE STATUS
========================= */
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