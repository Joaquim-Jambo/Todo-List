import express from "express";
import dotenv from "dotenv"
import todo_routes from "./routes/todosRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000; 

app.use(express.json())

app.use("/api/v1/todos", todo_routes)

app.listen(port, ()=>{
    console.log(`Server running on ${port}`)
})