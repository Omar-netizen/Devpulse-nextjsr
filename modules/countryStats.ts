import { Country } from "../lib/fetchCountries";

export interface CountryStats {
  totalCountries: number;
  totalPopulation: number;
  topCountries: Country[];
  allCountries: Country[];
}

export function getCountryStats(countries: Country[]): CountryStats {
  const sortedCountries = [...countries].sort(
    (a, b) => b.population - a.population
  );

  return {
    totalCountries: countries.length,
    totalPopulation: countries.reduce(
      (sum, country) => sum + country.population,
      0
    ),
    topCountries: sortedCountries.slice(0, 5),
    allCountries: sortedCountries,
  };
}
