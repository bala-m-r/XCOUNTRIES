import "./App.css";

function CountryCard({ country }) {
  return (
    <div className="country-card">
      <img
        src={country.flag}
        alt={`Flag of ${country.name}`}
        className="country-flag"
      />
      <div className="country-name">{country.name}</div>
    </div>
  );
}

export default CountryCard;
