const express = require("express");

const router = express.Router();

const protectRoute = require("../middleware/protectRoute");

const {
    createCustomer,
    getCustomers,
    getCustomerById
} = require("../controllers/customer.controller");

// Create Customer
router.post("/", protectRoute, createCustomer);

// Get All Customers
router.get("/", protectRoute, getCustomers);

// Get Customer By ID
router.get("/:id", protectRoute, getCustomerById);

module.exports = router;