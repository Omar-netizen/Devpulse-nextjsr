// 1. Import your UI panel and the statistics helper
import CountriesPanel from '@/components/panels/CountriesPanel';
import { getCountryStats } from '@/modules/countryStats';

// 2. Import the actual fetch function from your data module 
// (Adjust this import path based on where your fetchCountries file lives, e.g., '@/modules/data')
import { fetchCountries } from '@/lib/fetchCountries';

export default async function CountriesPage() {
  // 3. Fetch the full, single source of truth list (all 48 countries)
  const countries = await fetchCountries();
  
  // 4. Generate the stats from the full list
  const countryStats = getCountryStats(countries);

  return (
    <div className="p-6">
      <CountriesPanel countryStats={countryStats} />
    </div>
  );
}