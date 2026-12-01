// The frame of the page: header (with the 2 view buttons),
// the main section, and the footer, all in one component

// Props it gets from App:
// - view: which view is active, "explore" or "about"
// - setView: the function that changes the view (it lives in App)
// - children: whatever App puts between <Layout> and </Layout>
// (in our case, the filters and the county list)

function Layout({ view, setView, children }) {
    return (
        <>
        {/* HEADER: Title and navigation */}
        <header className="header">
            <h1>Getaway Index</h1>
            <p>Where America's vacation homes are</p>

            {/* <nav> is the semantic element for navigation links/buttons */}
            <nav>
                {/* Clicking a button calls setView, which changes the state in App.
                App re-renders, and Layout receives the new "view" prop. */}
                <button onClick={() => setView('explore')}>Explore</button>
                <button onClick={() => setView('about')}>About</button>
            </nav>
        </header>

        {/* MAIN: 1 of the 2 views */}
        <main className="main">
            {/* Conditional rendering with a ternary (a short if/else):
            if view is "about", show the About section,
            otherwise show the children (the data screen). */}
            {view === 'about' ? (
                <section className="about">
                    <h2>About this app</h2>

                    <h3>Problem statement</h3>
                    <p>
                        <strong>Who is it for:</strong> real estate investors and developers looking at
                        vacation home markets.
                    </p>
                    <p>
                        <strong>The problem:</strong> the Census data that shows where second homes are
                        concentrated is buried in raw tables, so comparing markets takes hours of
                        spreadsheet work.
                    </p>
                    <p>
                        <strong>Why it matters:</strong> a market with a lot of seasonal housing already
                        has proven vacation demand. That is the first test of whether the Florida
                        vacation-home model could be replicated somewhere else. Home prices then show whether
                        buying into that market is affordable, and the change over time shows whether
                        demand is growing.
                    </p>

                    <h3>Persona</h3>
                    <p>
                    Tatiana is an analyst at a Brazilian family office that already owns vacation
                    condos in Orlando. Her partners want to know which other U.S. counties look like
                    Orlando before they spend money on site visits, and whether those counties are
                    still affordable and growing. She is comfortable with numbers, but she does not
                    have time to dig through Census tables.
                    </p>

                    <h3>About the data</h3>
                    <p>
                    Seasonal units are housing units held "for seasonal, recreational, or occasional
                    use" (Census table B25004). Seasonal share = seasonal units ÷ total housing units.
                    Home values are the median value of owner-occupied homes (table B25077), in each
                    period's own dollars, not adjusted for inflation. "N/A" means the Census has no
                    value for that county.
                    </p>
                </section>
            ) : (
                children
            )}
        </main>

        {/* FOOTER: data source and credit */}
        <footer className="footer">
            <p>
                Data: U.S. Census Bureau, American Community Survey 5-year estimates (2010-2014, 2015-2019, 2020-2024).
            </p>
        </footer>
        </>
    )
}

export default Layout