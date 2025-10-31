import { useEffect, useState } from "react";
import "./App.css";
import CatInfo from "./Components/CatInfo.jsx";
import SideNav from "./Components/SideNav.jsx";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

function App() {
  const [list, setList] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [filterOrigin, setFilterOrigin] = useState("All");

  useEffect(() => {
    const fetchAllCats = async () => {
      const response = await fetch("https://api.thecatapi.com/v1/breeds", {
        headers: {
          "x-api-key": API_KEY,
        },
      });
      const json = await response.json();
      setList(json);
      setFilteredResults(json);
    };

    fetchAllCats().catch(console.error);
  }, []);

  // Search functionality
  const searchItems = (searchValue) => {
    setSearchInput(searchValue);
    filterCats(searchValue, filterOrigin);
  };

  // Filter functionality
  const filterCats = (searchValue, originValue) => {
    let filtered = list;

    if (originValue !== "All") {
      filtered = filtered.filter(
        (cat) => cat.origin.toLowerCase() === originValue.toLowerCase()
      );
    }

    if (searchValue) {
      filtered = filtered.filter((cat) =>
        cat.name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    setFilteredResults(filtered);
  };

  // Handle origin dropdown change
  const handleFilterChange = (value) => {
    setFilterOrigin(value);
    filterCats(searchInput, value);
  };

  // Summary Statistics
  const totalCats = filteredResults.length;
  const avgLifespan =
    filteredResults.reduce((sum, cat) => {
      const lifeRange = cat.life_span.split(" - ").map(Number);
      return sum + (lifeRange[0] + lifeRange[1]) / 2;
    }, 0) / (filteredResults.length || 1);

  const uniqueOrigins = [...new Set(list.map((cat) => cat.origin))];

  return (
    <div>
      <SideNav />
      <div className="whole-page">
        <h1>🐾 Cat Breed Dashboard</h1>

        <div className="controls">
          <input
            type="text"
            placeholder="Search breeds..."
            value={searchInput}
            onChange={(e) => searchItems(e.target.value)}
          />
          <select
            value={filterOrigin}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="All">All Origins</option>
            {uniqueOrigins.map((origin) => (
              <option key={origin} value={origin}>
                {origin}
              </option>
            ))}
          </select>
        </div>

        <div className="summary">
          <p>Total Breeds Displayed: {totalCats}</p>
          <p>Average Lifespan: {avgLifespan.toFixed(1)} years</p>
          <p>Unique Origins: {uniqueOrigins.length}</p>
        </div>

        <ul>
          {filteredResults.length > 0 ? (
            filteredResults.map((cat) => (
              <CatInfo
                key={cat.id}
                id={cat.id}
                name={cat.name}
                origin={cat.origin}
                temperament={cat.temperament}
                image={cat.image?.url}
              />
            ))
          ) : (
            <p>No matching breeds found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
