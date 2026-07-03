// import jwt from "jsonwebtoken";

// const authMiddleware = async (req, res, next) => {
//   try {
//     const token = req.headers.token;

//     if (!token) {
//       return res.json({
//         success: false,
//         message: "Not Authorized. Please login again.",
//       });
//     }

//     const token_decode = jwt.verify(token, process.env.JWT_SECRET);
//     req.body.userId = token_decode.id;
//     next();
//   } catch (error) {
//     console.log(error);
//     return res.json({
//       success: false,
//       message: "Error in auth middleware",
//     });
//   }
// };

// export default authMiddleware;

import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please login again.",
      });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // token.js me payload { userId } hai
    req.body.userId = token_decode.userId;

    if (!req.body.userId) {
      return res.status(401).json({
        success: false,
        message: "User not authorized",
      });
    }

    next();
  } catch (error) {
    console.log("AUTH MIDDLEWARE ERROR:", error);
    return res.status(401).json({
      success: false,
      message: "Invalid token. Please login again.",
    });
  }
};

export default authMiddleware;