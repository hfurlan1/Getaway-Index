// The ranked list of counties. If no county matches the filters,
// it shows the "no counties match" message instead.

// Props:
// - counties: the counties to show, already filtered and sorted by App
// - sortBy: ranks the counties by median home value or seasonal share

import CountyRow from './CountyRow'
import StatusMessage from './StatusMessage'

function CountyList({ counties, sortBy }) {
    // Empty state: nothing matched the search or the price limit
    if (counties.length === 0) {
        return <StatusMessage text="No counties match your filters." />
    }

    return (
        <section>
      <h2>
        Counties ranked by {sortBy === 'share' ? 'seasonal share' : 'median home value'}
      </h2>
            {/* <ol> is an ordered (numbered) list.
            map() gives us each county and its index (0, 1, 2, ...)
            so rank = index + 1. County names are unique inside one state,
            so the name works as the key. */}
            <ol className="county-list">
                {counties.map((county, index) => (
                    <CountyRow key={county.name} county={county} rank={index + 1} />
                ))}
            </ol>
        </section>
    )
}

export default CountyList