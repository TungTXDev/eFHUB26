const mongoose = require("mongoose");

const PositionSchema = new mongoose.Schema({
    position: {
        type: String,
        required: [true, "position is required"]
    },
}, {
    timestamps: true
});

const Position = mongoose.model("position", PositionSchema);

module.exports = Position;
