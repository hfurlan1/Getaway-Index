// A text box to filter counties by name

// Props:
// - search: the text typed so far
// - setSearch: the function that changes it (the state lives in App)

function SearchBar({ search, setSearch }) {
    return (
        <label>
            Search county{' '}
            {/* Every key press calls setSearch with the full text in the box.
            App re-renders and the county list is filtered again. */}
            <input
            type="text"
            value={search}
            placeholder="ex.: Orange"
            onChange={(e) => setSearch(e.target.value)}
            />
        </label>
    )
}

export default SearchBar