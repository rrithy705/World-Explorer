function PopulationFilter({ minPop, maxPop, setMinPop, setMaxPop, dataMax }) {
  const handleMinChange = (value) => {
    const num = Number(value);
    // Prevent min from exceeding max
    setMinPop(Math.min(num, maxPop));
  };

  const handleMaxChange = (value) => {
    const num = Number(value);
    // Prevent max from going below min
    setMaxPop(Math.max(num, minPop));
  };

  return (
    <div className="population-filter">
      <label>Population Range</label>

      <div className="range-inputs">
        <div className="bound-field">
          <span>Min</span>
          <input
            type="number"
            min="0"
            max={dataMax}
            value={minPop}
            onChange={(e) => handleMinChange(e.target.value)}
          />
        </div>

        <div className="bound-field">
          <span>Max</span>
          <input
            type="number"
            min="0"
            max={dataMax}
            value={maxPop}
            onChange={(e) => handleMaxChange(e.target.value)}
          />
        </div>
      </div>

      <div className="sliders">
        <input
          type="range"
          min="0"
          max={dataMax}
          value={minPop}
          onChange={(e) => handleMinChange(e.target.value)}
        />
        <input
          type="range"
          min="0"
          max={dataMax}
          value={maxPop}
          onChange={(e) => handleMaxChange(e.target.value)}
        />
      </div>

      <p className="range-display">
        {minPop.toLocaleString()} — {maxPop.toLocaleString()}
      </p>
    </div>
  );
}

export default PopulationFilter;