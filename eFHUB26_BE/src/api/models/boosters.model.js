const mongoose = require("mongoose");

const boosterSchema = new mongoose.Schema({
    boosterName: {
        type: String,
        required: [true, "boosterName is required"]
    },
    boosterSpecifics: [{
        default: []
    }],
    effect: {
        type: Number
    }
}, {
    timestamps: true
});

const Booster = mongoose.model("booster", boosterSchema);

module.exports = Booster;
