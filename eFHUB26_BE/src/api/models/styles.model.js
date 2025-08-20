const mongoose = require("mongoose");

const styleSchema = new mongoose.Schema({
    styleName: {
        type: String,
        required: [true, "styleName is required"]
    },
    compatiblePositions:  [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "position",  
        default: []
    }]
}, {
    timestamps: true
});

const Style = mongoose.model("style", styleSchema);

module.exports = Style;
