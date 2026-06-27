import CountriesPanel from '@/components/panels/CountriesPanel';
import { getCountryStats } from '@/modules/countryStats';

const ASIAN_COUNTRIES = [
  { name: { common: "China" }, population: 1412600000, capital: ["Beijing"], region: "Asia" },
  { name: { common: "India" }, population: 1380004385, capital: ["New Delhi"], region: "Asia" },
  { name: { common: "Indonesia" }, population: 273523615, capital: ["Jakarta"], region: "Asia" },
  { name: { common: "Pakistan" }, population: 220892340, capital: ["Islamabad"], region: "Asia" },
  { name: { common: "Bangladesh" }, population: 164689383, capital: ["Dhaka"], region: "Asia" },
  { name: { common: "Japan" }, population: 125836021, capital: ["Tokyo"], region: "Asia" },
  { name: { common: "Philippines" }, population: 109581078, capital: ["Manila"], region: "Asia" },
  { name: { common: "Vietnam" }, population: 97338579, capital: ["Hanoi"], region: "Asia" },
  { name: { common: "Turkey" }, population: 83429615, capital: ["Ankara"], region: "Asia" },
  { name: { common: "Iran" }, population: 83992949, capital: ["Tehran"], region: "Asia" },
  { name: { common: "Thailand" }, population: 69799978, capital: ["Bangkok"], region: "Asia" },
  { name: { common: "South Korea" }, population: 51780579, capital: ["Seoul"], region: "Asia" },
  { name: { common: "Saudi Arabia" }, population: 34813871, capital: ["Riyadh"], region: "Asia" },
  { name: { common: "Malaysia" }, population: 32365999, capital: ["Kuala Lumpur"], region: "Asia" },
  { name: { common: "Nepal" }, population: 29136808, capital: ["Kathmandu"], region: "Asia" },
  { name: { common: "Singapore" }, population: 5850342, capital: ["Singapore"], region: "Asia" },
  { name: { common: "UAE" }, population: 9890402, capital: ["Abu Dhabi"], region: "Asia" },
  { name: { common: "Qatar" }, population: 2881053, capital: ["Doha"], region: "Asia" },
];

// getStaticProps equivalent — fetched once at build time
async function getCountries() {
  return ASIAN_COUNTRIES;
}

export default async function CountriesPage() {
  const countries = await getCountries();
  const countryStats = getCountryStats(countries);

  return (
    <div className="p-6">
      <CountriesPanel countryStats={countryStats} />
    </div>
  );
}