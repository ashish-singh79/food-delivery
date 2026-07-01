import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import  cors from "cors"                 


const app = express();
const port = process.env.PORT || 5000;
// app.use(cors({                            //  connect data to frontend
//     origin: "https://food-delivery-1-9m47.onrender.com",
//     credentials: true
// }))

const allowedOrigins = [
  "http://localhost:5173",
  "https://food-delivery-1-9m47.onrender.com"
];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // allow Postman + server requests

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(null, false);
  },
  credentials: true
}));


app.use(express.json())  // convert data json format
app.use(cookieParser()) // token pass easlly in cookies
app.use("/api/auth", authRouter)

app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is listening on port ${port}`);
    });
});
// app.listen(port, () => {
//    connectDB()
//     console.log(`Server is listening on port ${port}`);
// });