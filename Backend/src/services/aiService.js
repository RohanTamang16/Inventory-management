const getRecommendations = async (inventory, days = 14) => {
    const res = await fetch(`${process.env.AI_URL}/recommendations`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.AI_API_KEY,
        },
        body: JSON.stringify({ forecast_days: days, inventory }),
        signal: AbortSignal.timeout(60000),
    });

    if (!res.ok) throw new Error(`AI service returned ${res.status}`);

    return (await res.json()).recommendations;
};

module.exports = { getRecommendations };