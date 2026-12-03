// A dropdown to choose how the county list is ranked:
// by seasonal share or by median home value.
//
// Props:
// - sortBy: the ranking chosen now, "share" or "value"
// - setSortBy: the function that changes it (the state lives in App)

function SortSelect({ sortBy, setSortBy }) {
    return (
      <label>
        Rank by{' '}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="share">Seasonal share</option>
          <option value="value">Median home value</option>
        </select>
      </label>
    )
  }
  
  export default SortSelect