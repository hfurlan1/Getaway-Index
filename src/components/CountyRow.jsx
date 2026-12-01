// One county in the list: name, total units, seasonal share
// (as a number and as a simple bar), and median home value

// Props:
// - county: one county object, ex.:
//   { name, state, totalUnits, seasonalUnits, medianValue }
// - rank: its position in the list (1, 2, 3, ...)

function CountyRow({ county, rank }) {
    // Seasonal share as a percentage, ex.: 22.2
    const share = (county.seasonalUnits / county.totalUnits) * 100

    // If the Census had no value, medianValue is null, so we show "N/A"
    const value = county.medianValue === null ? 'N/A' : '$' + county.medianValue.toLocaleString()

    return (
        <li className="county-row">
            <span>
                {rank}. {county.name}
            </span>
            <span>{county.totalUnits.toLocaleString()} units</span>
            <span>{share.toFixed(1)}% seasonal</span>
            <span>Median value: {value}</span>

            {/* The bar: a gray track with a colored fill inside it.
            The fill's width is the seasonal share, so 22% fills 22% of the track.
            style={{ ... }} sets CSS directly: the outer braces mean
            "JavaScript here", the inner braces are a JavaScript object. */}
            <div className="bar-track">
                <div className="bar-fill" style={{ width: share + '%' }}></div>
            </div>
        </li>
    )
}

export default CountyRow