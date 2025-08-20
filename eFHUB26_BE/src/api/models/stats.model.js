const mongoose = require("mongoose");

const statsSchema = new mongoose.Schema({
    // Attacking
    offensiveAwareness: { type: Number, min: 0, max: 105 },
    finishing: { type: Number, min: 0, max: 105 },
    kickingPower: { type: Number, min: 0, max: 105 },

    // Ball Control
    ballControl: { type: Number, min: 0, max: 105 },
    dribbling: { type: Number, min: 0, max: 105 },
    tightPossession: { type: Number, min: 0, max: 105 },
    balance: { type: Number, min: 0, max: 105 },

    // Passing
    lowPass: { type: Number, min: 0, max: 105 },
    loftedPass: { type: Number, min: 0, max: 105 },
    curl: { type: Number, min: 0, max: 105 },

    // Defending
    defensiveAwareness: { type: Number, min: 0, max: 105 },
    tackling: { type: Number, min: 0, max: 105 },
    defensiveEngagement: { type: Number, min: 0, max: 105 },
    aggression: { type: Number, min: 0, max: 105 },

    // Physical / Speed
    speed: { type: Number, min: 0, max: 105 },
    acceleration: { type: Number, min: 0, max: 105 },
    physicalContact: { type: Number, min: 0, max: 105 },
    jump: { type: Number, min: 0, max: 105 },
    stamina: { type: Number, min: 0, max: 105 },

    // Goalkeeping (GK only)
    gkAwareness: { type: Number, min: 0, max: 105 },
    gkCatching: { type: Number, min: 0, max: 105 },
    gkClearing: { type: Number, min: 0, max: 105 },
    gkReflexes: { type: Number, min: 0, max: 105 },
    gkReach: { type: Number, min: 0, max: 105 },
}, {
    timestamps: true
});

const Stats = mongoose.model("stats", statsSchema);

module.exports = Stats;