import { createRepository } from "./create-repository";

const games = createRepository(database => {
    const addWinner = async (guildId: string, hostId: number, winnerId: number, time: Date) => {
        const season = await database.seasons.findFirst({
            where: { guildId, isActive: true },
            select: { id: true }
        });

        const activeSeason =
            season ??
            (await database.seasons.create({
                data: {
                    guildId,
                    isActive: true
                },
                select: { id: true }
            }));

        return database.games.create({
            data: {
                guildId,
                hostParticipantId: hostId,
                winnerParticipantId: winnerId,
                seasonId: activeSeason.id,
                timestamp: time
            }
        });
    };

    const getWinner = async (guildId: string, time: Date) => {
        const game = await database.games.findFirst({
            where: { guildId, timestamp: { gte: time }, season: { isActive: true } },
            include: { winnerParticipant: true }
        });

        return game?.winnerParticipant;
    };

    return { addWinner, getWinner };
});

export { games };
