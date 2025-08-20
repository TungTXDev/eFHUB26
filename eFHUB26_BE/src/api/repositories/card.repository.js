const db = require("../models");

async function findById(cardId) {
    return db.Card.findById(cardId); 
}

module.exports = {
    findById,
};
