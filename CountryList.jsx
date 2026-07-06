function CountryList({ countries }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Country</th>
          <th>Capital</th>
          <th>Population</th>
          <th>Region</th>
        </tr>
      </thead>

      <tbody>
        {countries.map((country) => (
          <tr key={country.name.common}>
            <td>{country.name.common}</td>

            <td>
              {country.capital
                ? country.capital[0]
                : "N/A"}
            </td>

            <td>{country.population.toLocaleString()}</td>

            <td>{country.region}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CountryList;