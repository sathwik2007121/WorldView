/**
 * REST Countries Atlas Data Service
 * Comprehensive geographic, demographic, and geopolitical data for nations worldwide.
 */

let countriesCache = [];

export async function fetchCountries() {
  if (countriesCache.length > 0) return countriesCache;

  try {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,population,area,languages,currencies,continents,latlng,flags,cca2,cca3,timezones');
    if (!res.ok) throw new Error(`REST Countries HTTP ${res.status}`);
    const data = await res.json();

    countriesCache = data.map((c) => ({
      name: c.name?.common || 'Unknown',
      officialName: c.name?.official || '',
      cca2: c.cca2,
      cca3: c.cca3,
      capital: c.capital?.[0] || 'N/A',
      population: c.population || 0,
      areaSqKm: c.area || 0,
      continent: c.continents?.[0] || 'Global',
      flag: c.flags?.svg || c.flags?.png || '',
      latitude: c.latlng?.[0] || 0,
      longitude: c.latlng?.[1] || 0,
      languages: Object.values(c.languages || {}),
      currencies: Object.values(c.currencies || {}).map(cur => `${cur.name} (${cur.symbol || ''})`),
      timezones: c.timezones || []
    })).sort((a, b) => b.population - a.population);

    return countriesCache;
  } catch (err) {
    console.warn('[WorldView Countries API] Live fetch failed, using fallback country dataset:', err.message);
    return getCuratedCountries();
  }
}

function getCuratedCountries() {
  return [
    {
      name: "United States",
      officialName: "United States of America",
      cca2: "US",
      cca3: "USA",
      capital: "Washington, D.C.",
      population: 339996563,
      areaSqKm: 9833517,
      continent: "North America",
      flag: "https://flagcdn.com/us.svg",
      latitude: 38.0,
      longitude: -97.0,
      languages: ["English"],
      currencies: ["United States dollar ($)"],
      timezones: ["UTC-12:00", "UTC-05:00", "UTC-04:00"]
    },
    {
      name: "India",
      officialName: "Republic of India",
      cca2: "IN",
      cca3: "IND",
      capital: "New Delhi",
      population: 1428627663,
      areaSqKm: 3287263,
      continent: "Asia",
      flag: "https://flagcdn.com/in.svg",
      latitude: 20.0,
      longitude: 77.0,
      languages: ["Hindi", "English"],
      currencies: ["Indian rupee (₹)"],
      timezones: ["UTC+05:30"]
    },
    {
      name: "China",
      officialName: "People's Republic of China",
      cca2: "CN",
      cca3: "CHN",
      capital: "Beijing",
      population: 1411750000,
      areaSqKm: 9596961,
      continent: "Asia",
      flag: "https://flagcdn.com/cn.svg",
      latitude: 35.0,
      longitude: 105.0,
      languages: ["Mandarin Chinese"],
      currencies: ["Chinese yuan (¥)"],
      timezones: ["UTC+08:00"]
    },
    {
      name: "Japan",
      officialName: "Japan",
      cca2: "JP",
      cca3: "JPN",
      capital: "Tokyo",
      population: 124500000,
      areaSqKm: 377975,
      continent: "Asia",
      flag: "https://flagcdn.com/jp.svg",
      latitude: 36.0,
      longitude: 138.0,
      languages: ["Japanese"],
      currencies: ["Japanese yen (¥)"],
      timezones: ["UTC+09:00"]
    },
    {
      name: "Germany",
      officialName: "Federal Republic of Germany",
      cca2: "DE",
      cca3: "DEU",
      capital: "Berlin",
      population: 84358845,
      areaSqKm: 357114,
      continent: "Europe",
      flag: "https://flagcdn.com/de.svg",
      latitude: 51.0,
      longitude: 9.0,
      languages: ["German"],
      currencies: ["Euro (€)"],
      timezones: ["UTC+01:00"]
    },
    {
      name: "Brazil",
      officialName: "Federative Republic of Brazil",
      cca2: "BR",
      cca3: "BRA",
      capital: "Brasília",
      population: 216422446,
      areaSqKm: 8515767,
      continent: "South America",
      flag: "https://flagcdn.com/br.svg",
      latitude: -10.0,
      longitude: -55.0,
      languages: ["Portuguese"],
      currencies: ["Brazilian real (R$)"],
      timezones: ["UTC-05:00", "UTC-04:00", "UTC-03:00"]
    },
    {
      name: "United Kingdom",
      officialName: "United Kingdom of Great Britain and Northern Ireland",
      cca2: "GB",
      cca3: "GBR",
      capital: "London",
      population: 67736802,
      areaSqKm: 242900,
      continent: "Europe",
      flag: "https://flagcdn.com/gb.svg",
      latitude: 54.0,
      longitude: -2.0,
      languages: ["English"],
      currencies: ["British pound (£)"],
      timezones: ["UTC+00:00"]
    },
    {
      name: "Australia",
      officialName: "Commonwealth of Australia",
      cca2: "AU",
      cca3: "AUS",
      capital: "Canberra",
      population: 26439111,
      areaSqKm: 7692024,
      continent: "Oceania",
      flag: "https://flagcdn.com/au.svg",
      latitude: -27.0,
      longitude: 133.0,
      languages: ["English"],
      currencies: ["Australian dollar ($)"],
      timezones: ["UTC+08:00", "UTC+09:30", "UTC+10:00"]
    }
  ];
}
