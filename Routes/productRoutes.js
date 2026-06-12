const express = require("express");
const router = express.Router();

const { ProductCreateController, ProductgetController, Productputcontroller, productdeletecontroller,} = require("../Controller/productController");

router.post("/create-product", ProductCreateController);
router.get("/get-product", ProductgetController);
router.put("/put-product/:id", Productputcontroller);
router.delete("/delete-product/:id", productdeletecontroller);

module.exports = router;