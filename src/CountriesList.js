import CountryCard from "./CountryCard";
import "./App.css";

function CountriesList({ countries }) {
  return (
    <div className="app">
      <div className="countries-grid">
        {countries.map((country) => (
          <CountryCard
            key={country.name}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default CountriesList;
