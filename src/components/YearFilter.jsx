// A dropdown to choose which 5-year period of Census data to show.
// When the year changes, App loads that year's file again

// Props:
// - year: the year chosen now ("2014", "2019", "2024")
// - setYear: the function that changes it (the state lives in App)

function YearFilter({ year, setYear }) {
    return (
        <label>
            Period{' '}
            <select value={year} onChange={(e) => setYear(e.target.value)}>
                {/* The value matches the file name (counties-2014.json)
                The text shows the full 5-year period that the data covers */}
                <option value="2014">2010-2014</option>
                <option value="2019">2015-2019</option>
                <option value="2024">2020-2024</option>
            </select>
        </label>
    )
}

export default YearFilter
