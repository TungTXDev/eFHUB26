const db = require("../models");

async function findById(cardId) {
    return db.Player.findById(cardId); 
}

module.exports = {
    findById,
};
