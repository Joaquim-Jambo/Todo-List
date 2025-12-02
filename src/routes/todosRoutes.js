import express from "express"

const routes = express.Router();

routes.get('/', (_, res) => {
    res.status(200).json({ data: "Hello World" });
})

export default routes