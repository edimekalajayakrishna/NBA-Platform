const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true
        },

        contactPerson: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true
        },

        phone: {
            type: String
        },

        industry: {
            type: String,
            required: true
        },

        companySize: {
            type: String,
            enum: ["Small", "Medium", "Enterprise"],
            default: "Small"
        },

        renewalDate: {
            type: Date
        },

        healthScore: {
            type: Number,
            default: 100
        },

        status: {
            type: String,
            enum: ["Active", "At Risk", "Churned"],
            default: "Active"
        },

        notes: {
            type: String
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }

    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Customer", customerSchema);