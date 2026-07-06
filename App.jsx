import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "rc_live_600eaa7dead4400296b12b211839cbf9";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [minPop, setMinPop] = useState(0);
  const [maxPop, setMaxPop] = useState(0);
  const [dataMax, setDataMax] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          "https://api.restcountries.com/countries/v5?limit=100&response_fields=names.common,capitals,population,region",
          { headers: { Authorization: `Bearer ${API_KEY}` } }
        );

        if (!res.ok) {
          const errBody = await res.json();
          throw new Error(errBody.errors?.[0]?.message || "Request failed");
        }

        const json = await res.json();
        const list = json.data.objects.filter((c) => c.population);

        setCountries(list);
        const max = Math.max(...list.map((c) => c.population));
        setDataMax(max);
        setMaxPop(max);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  const regions = [...new Set(countries.map((c) => c.region))];
  const avgPop = countries.length
    ? Math.round(countries.reduce((s, c) => s + c.population, 0) / countries.length)
    : 0;

  const filtered = countries.filter(
    (c) =>
      c.names.common.toLowerCase().includes(search.toLowerCase()) &&
      (region === "All" || c.region === region) &&
      c.population >= minPop &&
      c.population <= maxPop
  );

  if (error) {
    return (
      <div className="App">
        <p style={{ color: "red", margin: 40 }}>Error loading data: {error}</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header>
        <h1>🌎 World Explorer Dashboard</h1>
        <p>Explore countries around the world.</p>
      </header>

      {countries.length === 0 ? (
        <p>Loading countries...</p>
      ) : (
        <>
          <div className="summary">
            {[
              ["Countries", countries.length],
              ["Regions", regions.length],
              ["Avg Population", avgPop.toLocaleString()],
            ].map(([title, value]) => (
              <div className="card" key={title}>
                <h2>{value}</h2>
                <p>{title}</p>
              </div>
            ))}
          </div>

          <div className="controls">
            <input
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={region} onChange={(e) => setRegion(e.target.value)}>
              {["All", "Africa", "Americas", "Asia", "Europe", "Oceania"].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>

            <div className="population-filter">
              <label>Population Range</label>
              <div className="range-inputs">
                <input
                  type="number"
                  value={minPop}
                  onChange={(e) => setMinPop(Math.min(+e.target.value, maxPop))}
                />
                <input
                  type="number"
                  value={maxPop}
                  onChange={(e) => setMaxPop(Math.max(+e.target.value, minPop))}
                />
              </div>
              <input
                type="range"
                min="0"
                max={dataMax}
                value={minPop}
                onChange={(e) => setMinPop(Math.min(+e.target.value, maxPop))}
              />
              <input
                type="range"
                min="0"
                max={dataMax}
                value={maxPop}
                onChange={(e) => setMaxPop(Math.max(+e.target.value, minPop))}
              />
              <p>{minPop.toLocaleString()} — {maxPop.toLocaleString()}</p>
            </div>
          </div>

          <p className="results-count">Showing {filtered.length} results</p>

          <table>
            <thead>
              <tr><th>Country</th><th>Capital</th><th>Population</th><th>Region</th></tr>
            </thead>
            <tbody>
              {filtered.slice(0, 50).map((c) => (
                <tr key={c.names.common}>
                  <td>{c.names.common}</td>
                  <td>{c.capitals?.[0]?.name || "N/A"}</td>
                  <td>{c.population.toLocaleString()}</td>
                  <td>{c.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}