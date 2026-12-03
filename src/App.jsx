// the parent component
// Holds all the state, loads the data file for the chosen year,
// filters and sorts the counties, and passes everything down to the children

import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import StateFilter from './components/StateFilter'
import YearFilter from './components/YearFilter'
import PriceFilter from './components/PriceFilter'
import SearchBar from './components/SearchBar'
import SortSelect from './components/SortSelect'
import StatsSummary from './components/StatsSummary'
import CountyList from './components/CountyList'
import StatusMessage from './components/StatusMessage'
import './App.css'

function App() {
  // 1. STATE
  const [view, setView] = useState('explore') // which view to show
  const [year, setYear] = useState('2024') // which period to show: 2014, 2019, or 2024
  const [selectedState, setSelectedState] = useState('Florida') // the state in the dropdown
  const [maxPrice, setMaxPrice] = useState('') // price limit as text; '' means no limit
  const [search, setSearch] = useState('') // what the user typed inn the search box
  const [sortBy, setSortBy] = useState('share') // how to rank: 'share' or 'value'
  const [counties, setCounties] = useState([]) // the list of counties for that year
  const [loading, setLoading] = useState(true) // true while the file is being loaded
  const [error, setError] = useState('') // an error message if loading fails

  // 2. SIDE EFFECT: LOAD THE DATA FILE FOR CHOSEN YEAR
  // Runs once when the page first loads, and again every time "year" changes
  // "year" is in the dependency array because the file name uses it
  // a new year means we need a different file
  useEffect(() => {
    // useEffect itself cannot be async, so we create an async function inside
    async function loadCounties() {
      setLoading(true) // show the loading message
      setError('') // clear any old error

      try {
        // ask for the JSON file for this year (ex.: /data/counties-2024.json)
        const response = await fetch(`/data/counties-${year}.json`)

        // fetch only throws on network failures, so we check the status ourselves
        // for example, 404 means the file was not found
        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status)
        }

        // Turn the file's text into a JavaScript array
        // The Census sends an array of arrays (rows). The first row is the header
        // and each row after it is one county, with every value written as text.
        const rows = await response.json()

        // rows[0] is the header row, so slice(1) keeps everything after it
        // map() turns each row (an array) into an object with clear names
        const cleaned = rows.slice(1).map((row) => {
          // "Osceola County, Florida -> ["Osceola County", "Florida"]
          const parts = row[0].split(', ')

          // The Census data uses a negative code (like -66666666) when it has
          // no median value for a county. We store null ("no value") instead,
          // so the app can show "N/A" and never a fake number
          const value = Number(row[3])

          return {
            name: parts[0], // "Osceola County"
            state: parts[1], // "Florida"
            totalUnits: Number(row[1]), // B25001_001E: total housing units
            seasonalUnits: Number(row[2]), // B25004_006E: seasonal / vacation units
            medianValue: value > 0 ? value : null, // B25077_001E: median home values, or null
          }
        })

        // Save the cleaned list in state, which makes React re-render the page
        setCounties(cleaned)
      } catch {
        // Any failure (file missing, bad JSON, no internet) ends up here
        setError('Could not load the Census data. Please refresh the page and try again.')
      } finally {
        // Whether it worked or not, loading is over
        setLoading(false)
      }
    }

    loadCounties()
  }, [year])

  // 3. DATA FOR THE STATE DROPDOWN
  // Take the state of every county
  // A Set keeps each value only oncem and [... ] turns it back into an array
  const states = [...new Set(counties.map((county) => county.state))].sort()

  // 4. COUNTIES IN THE CHOSEN STATE
  // Used by StatsSummary (state totals) and as the starting point for the list
  const stateCounties = counties.filter((county) => county.state === selectedState)

  // 5. APPLY THE SEARCH AND PRICE FILTERS
  const visibleCounties = stateCounties.filter((county) => {
    // Search: keep the county if its name contains the text typed
    // toLowerCase() makes the search ignore capital letters
    const matchesSearch = county.name.toLowerCase().includes(search.toLowerCase())

    // Price: if no limit is chosen (''), every county passes
    // Otherwise, the county needs a known value at or below the limit
    // (counties with "N/A" are hidden, since we cannot check them)
    const matchesPrice =
      maxPrice === '' || (county.medianValue !== null && county.medianValue <= Number(maxPrice))

    // Keep the county only if it passes both filters
    return matchesSearch && matchesPrice
  })

  // 6. CHOOSE HOW TO RANK
  if (sortBy === 'share') {
    // Highest seasonal share first
    visibleCounties.sort(
      (a, b) => b.seasonalUnits / b.totalUnits - a.seasonalUnits / a.totalUnits
    )
  } else {
    // Highest median home value first.
    // Counties with no value (null) count as 0, so they go to the bottom.
    visibleCounties.sort((a, b) => (b.medianValue || 0) - (a.medianValue || 0))
  }

  // 7. WHAT TO SHOW BELOW THE FILTERS
  let content
  if (loading) {
    content = <StatusMessage text="Loading Census data..." />
  } else if (error) {
    content = <StatusMessage text={error} />
  } else {
    content = (
      <>
        <StatsSummary counties={stateCounties} selectedState={selectedState} year={year} />
        <CountyList counties={visibleCounties} sortBy={sortBy} />
      </>
    )
  }
  
  // 8. THE PAGE
  // Everything between <Layout> and </Layout> is the Explore view (as a prop called children)
  // Layout shows it only when the Explore view is active
  return (
    <Layout view={view} setView={setView}>
      <section className="filters">
        <StateFilter
          states={states}
          selectedState={selectedState}
          setSelectedState={setSelectedState}
        />
        <YearFilter year={year} setYear={setYear} />
        <PriceFilter maxPrice={maxPrice} setMaxPrice={setMaxPrice} />
        <SearchBar search={search} setSearch={setSearch} />
        <SortSelect sortBy={sortBy} setSortBy={setSortBy} />
      </section>

      {content}
    </Layout>
  )

}

export default App