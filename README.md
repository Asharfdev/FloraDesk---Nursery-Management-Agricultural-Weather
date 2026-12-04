# FloraDesk

A simple, lightweight dashboard for managing a plant nursery and checking local weather conditions—built with vanilla JavaScript, Bootstrap 5, and the Open-Meteo API
.
## What it does

- **Inventory at a glance**: Displays total plants in stock, active varieties, and total inventory value (in MAD).
- **Plant management (CRUD)**: Browse your plant catalog, add new plants, edit details, or remove items with confirmation prompts. Cards automatically flag items with **5 or fewer** units as **Low Stock**.
- **Search, filter & sort**: Search by common or scientific name, filter by category (*Aromatique*, *Arbre fruitier*, *Plante d'intérieur*, *Succulente*, *Plante ornementale*), or sort by price, quantity, and name (A–Z).
- **City weather check**: Enter any city name to view current wind speed, precipitation, and temperature via Open-Meteo (no API key required).

## Tech stack

- HTML5 & CSS3
- Vanilla JavaScript (ES6+)
- [Bootstrap 5](https://getbootstrap.com/) & [SweetAlert](https://sweetalert.js.org/)
- [Open-Meteo Geocoding & Weather APIs](https://open-meteo.com/)

## Project structure


├── index.html          # Main dashboard layout & plant modal
├── main.js             # Inventory logic, stats, search/sort, and weather API
├── style/
│   └── style.css       # Custom layout and component styles
├── data/
│   └── plants.json     # Sample plant catalog
└── assets/             # Logos and images

