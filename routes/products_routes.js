const express = require("express");
const router = express.Router();

const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "products.json");

router.get("/", (req, res) =>{
    try {
        const data = fs.readFileSync(filePath , "utf-8");
        if(!data){
           return res.status(200).json("no products");
        }
        const products = JSON.parse(data);
        console.log(products);
        res.status(200).json(products);
    } catch (error) {
        res.status(400).json("error");
    }
    
});

router.post("/", (req, res) =>{
    const newProduct = req.body;
    const id = newProduct.id;
    let data;
    if(fs.existsSync(filePath)){
        data = fs.readFileSync(filePath , "utf-8");
    }
    else{
        return res.status(404).send("File was not found.");
    }
    const products = data ? JSON.parse(data) : [];
    const find_product = products.filter((product) => product.id === id); // מחזיר מערך עם הפריט ששווה לאותו ה id
    if(find_product.length !== 0){
        res.status(409).send("ID exist , send new data.");
        return;
    }
    products.push(newProduct);
    fs.writeFileSync(filePath, JSON.stringify(products));
    res.status(201).json("New product was added successfully.");
});

router.delete("/:id", (req, res) =>{
     if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath , "utf-8");
        const products = JSON.parse(data);
        const index = products.findIndex(product => product.id === Number(req.params.id));  // מחזיר את המיקום של הפריט במערך 
        if(index !== -1){
            products.splice(index , 1);
            fs.writeFileSync(filePath, JSON.stringify(products));
            res.status(201).json(products);
        }
        else{
            res.status(404).send("Product not found.");
        }
    }
});

module.exports = router;


