// A dropdown to hide counties whose median home value is above a certain price

// Props:
// - maxPrice: the limit chosen now, as text ("" means no limit)
// - setMaxPrice: the function that changes it (the state lives in App)

function PriceFilter({ maxPrice, setMaxPrice }) {
    return (
        <label>
            Max median home value{' '}
            <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
                {/* An empty value means "Any": App will not filter by price */}
                <option value="">Any</option>
                <option value="200000">$200,000</option>
                <option value="300000">$300,000</option>
                <option value="500000">$500,000</option>
                <option value="750000">$750,000</option>
                </select> 
        </label>
    )
}

export default PriceFilter