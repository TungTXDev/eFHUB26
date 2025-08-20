class CreateCardDTO {
    constructor(body) {
        this.player = body.player;
        this.stats = body.stats;
        this.skills = body.skills;
        this.club = body.club;
        this.boosters = body.boosters || [];
        this.mainPosition = body.mainPosition;
        this.secondaryPositions = body.secondaryPositions || [];
        this.category = body.category;

        this.season = body.season;
        this.age = body.age;
        this.jerseyNumber = body.jerseyNumber;
        this.strongerFoot = body.strongerFoot;
        this.height = body.height;
        this.weight = body.weight;
        this.weakFootUsage = body.weakFootUsage;
        this.weakFootAccuracy = body.weakFootAccuracy;
        this.form = body.form;
        this.injuryResistance = body.injuryResistance;
    }
}

module.exports = CreateCardDTO;
