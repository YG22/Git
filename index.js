require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT;

app.use(express.json());

const products = require("./routes/products_routes");
// const users = require("./routes/users_routes");
app.use("/products", products);
// app.use("/users", users);


app.listen(port, ()=>{
    console.log(`I'm listening at port ${port}!`);
});