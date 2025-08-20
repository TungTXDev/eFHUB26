const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
    player: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "player",
        required: true
    },

    stats: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "stats",
        required: true
    },

    skills: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "skill_inCard",
        required: true
    },

    club: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "club",
        required: true
    },

    boosters: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "booster",
        default: []
    }],

    mainPosition: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "position",
        required: true
    },

    secondaryPositions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "position",
        default: []
    }],

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: true
    },

    season: {
        type: String
    },

    age: {
        type: Number
    },

    jerseyNumber: {
        type: Number,
        min: 0,
        required: true,
    },

    strongerFoot: {
        type: String,
        enum: ["Left", "Right"],
        required: true
    },

    height: {
        type: Number,
        min: 0
    },

    weight: {
        type: Number,
        min: 0
    },

    weakFootUsage: {
        type: String,
        enum: ["Almost Never", "Occasionlly", "Regularly"],
        required: true
    },

    weakFootAccuracy: {
        type: String,
        enum: ["Medium", "High", "Very high"],
        required: true
    },

    form: {
        type: String,
        enum: ["Inconsistent", "Standard", "Unwavering"],
        required: true
    },

    injuryResistance: {
        type: String,
        enum: ["Low", "Medium", "High"],
        required: true
    },
}, { timestamps: true });

const Card = mongoose.model("card", cardSchema);
module.exports = Card;
