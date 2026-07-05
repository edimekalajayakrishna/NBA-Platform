const Customer = require("../models/Customer");

// Create Customer
const createCustomer = async (req, res) => {
    try {

        const {
            companyName,
            contactPerson,
            email,
            phone,
            industry,
            companySize,
            renewalDate,
            notes
        } = req.body;

        // Validation
        if (!companyName || !contactPerson || !email || !industry) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const customer = await Customer.create({
            companyName,
            contactPerson,
            email,
            phone,
            industry,
            companySize,
            renewalDate,
            notes,

            owner: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Customer created successfully",
            customer
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// Get All Customers

const getCustomers = async (req, res) => {

    try {

        const customers = await Customer.find({
            owner: req.user._id
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Get Customer By ID

const getCustomerById = async (req, res) => {

    try {

        const customer = await Customer.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            customer
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};
module.exports = {
    createCustomer,
    getCustomers,
    getCustomerById
};