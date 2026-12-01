// Shows totals for the whole chosen state in the chosen period of time
// total housing units, seasonal units, and the seasonal share

// Props
// - counties: every county in the chosen state (not affected by search or price)
// - selectedState: the state's name, for the title
// - year: the chosen period, for the title

function StatsSummary({ counties, selectedState, year }) {
    // Add up the units of every county in the state
    let totalUnits = 0
    let seasonalUnits = 0
    for (const county of counties) {
        totalUnits += county.totalUnits
        seasonalUnits += county.seasonalUnits
    }

    // Seasonal share as a percentage with one decimal (ex.: "6.7")
    const share = ((seasonalUnits / totalUnits) * 100).toFixed(1)

    return (
        <section className="stats">
            <h2>
                {selectedState}, {Number(year) - 4}-{year}
            </h2>
            {/* toLocalString() adds thousands separators: 1234567 -> "1,234,567" */}
            <p>Housing units: {totalUnits.toLocaleString()}</p>
            <p>Seasonal units: {seasonalUnits.toLocaleString()}</p>
            <p>Seasonal share: {share}%</p>
        </section>
    )
}

export default StatsSummary