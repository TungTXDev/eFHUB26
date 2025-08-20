const { PlayerRepository } = require("../repositories");

async function getPlayerDetail(playerId) {
    const card = await PlayerRepository.findById(playerId);

    if (!card) {
        const error = new Error("Card not found");
        error.status = 404;
        throw error;
    }
    return card;
}

module.exports = {
    getPlayerDetail,
};
