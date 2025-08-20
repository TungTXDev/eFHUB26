const { CardRepository } = require("../repositories");

async function getCardDetail(cardId) {
    const card = await CardRepository.findById(cardId);

    if (!card) {
        const error = new Error("Card not found");
        error.status = 404;
        throw error;
    }
    return card;
}

module.exports = {
    getCardDetail,
};
