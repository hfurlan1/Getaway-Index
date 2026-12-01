// A dropdown to choose a state

// Props:
// - states: the list of state names to offer (App builds it from the data)
// - selectedState: the state that is currently picked
// - setSelectedState: the function that changes it (the state lives in App)

function StateFilter({ states, selectedState, setSelectedState }) {
    return (
        <label>
            State{' '}
            {/* "value" makes the dropdown show what is in state (a controlled input).
            onChange runs every time the user picks an option;
            e.target.value is the option they picked. */}
            <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
                {/* map() turns each state name into an <option>
                React needs a unique "key" on each item in a list; the name is unique */}
                {states.map((state) => (
                    <option key={state} value={state}>
                        {state}
                    </option>
                ))}
            </select>
        </label>
    )
}

export default StateFilter