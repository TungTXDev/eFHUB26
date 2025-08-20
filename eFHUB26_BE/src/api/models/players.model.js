const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
    playerName: {
        type: String,
        required: [true, "player_name is required"]
    },
    nationality: {
        type: String,
        required: [true, "nationality is required"],
    },
    birthDate: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true
});

const Player = mongoose.model("player", playerSchema);

module.exports = Player;
