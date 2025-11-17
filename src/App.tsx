import { useState } from "react";

function App() {
  const [country, setCountry] = useState("Kenya");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchUniversity() {

    if(!country.trim()){
      setError("Input Country required");
        setData([]); // remember this clear old results

      return;

    }
    setLoading(true);
    setError("");
    setData([]); ///this clears old data b4 new search

    try {
      const response = await fetch(
        `http://universities.hipolabs.com/search?country=${country}`,
      );

      const universities = await response.json();

      if (universities.length === 0) {
        setError("No universities found!!");
      }
    
      setData(universities);
    } catch (error) {
      setError("Something went wrong!!....Please Try Again");
    }
    setLoading(false);
  }

  return (
    <div className="universe-box">
      <h1>University search</h1>

      <input
        type="text"
        placeholder="Enter country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <button className="search" onClick={fetchUniversity}>
        Search
      </button>

      {/* Loading Message */}
      {loading && <p style={{ color: "green" }}>Loading universities... </p>}

      {/* Error Message */}
      {!loading && error && <p style={{ color: "red" }}>{error}</p>}

      {/* Display Table */}
      {!loading && data.length > 0 && (
        <table className="results">
          <thead>
            <tr>
              <th>University Name</th>
              <th>Country</th>
              <th>Website</th>
            </tr>
          </thead>
          <tbody>
            {data.map((uni, index) => (
              <tr key={index}>
                <td>{uni.name}</td>
                <td>{uni.country}</td>
                <td>
                  <a
                    href={uni.web_pages[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Website
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
