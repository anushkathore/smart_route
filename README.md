🧭 Smart Route

A multi-modal journey planner that recommends the best way to travel by **combining** bus, walking, rickshaw and cab, instead of suggesting just one mode of transport.

🔗 Live demo:** https://anushkathore.github.io/smart_route/

For example, for a trip from *Pune Railway Station* to *Hinjawadi*, it can suggest **Bus → Walk → Rickshaw** rather than an expensive direct cab.

 ✨ Features
- Signup / login with session persistence (browser localStorage)
- Inputs: starting location, destination, budget and priority (Save Money or Save Time)
- Generates multiple route options
- Each route shows the modes used, estimated time, estimated cost, distance and number of changes
- Recommends the best route for the selected priority within the budget
- Shows **Cheapest**, **Fastest** and **Balanced** alternatives
- Routes over the budget are dimmed and never recommended
- Responsive design with automatic light/dark mode

 🛠 Tech Stack
HTML5 · CSS3 (Grid, Flexbox, CSS variables) · JavaScript (ES6) · localStorage

🧠 How It Works
1. **Distance:** the haversine formula calculates the straight-line distance between two coordinates. It is multiplied by 1.3 to approximate road distance.
2. **Route generation:** route templates (for example Bus + Walk + Rickshaw) split the total distance between transport modes. For each leg, time = `distance / speed + wait time` and cost = `base fare + per-km fare × distance`.
3. **Budget filtering:** routes that cost more than the user's budget are excluded from recommendations.
4. **Recommendation:** *Save Money* picks the cheapest route and *Save Time* picks the fastest. The *Balanced* route minimizes `cost / maxCost + time / maxTime`.

📁 Project Structure
```
smart_route/
├── index.html   # complete app: layout, styles and JavaScript
├── README.md
└── LICENSE
```

▶️ Run Locally
No installation needed. Download `index.html` and open it in any browser.

⚠️ Limitations
- Uses **mock data** for 14 places in Pune. Fares and speeds are estimates.
- Login is a **demo only**. Accounts are stored in the browser with a simple hash, so it is not secure.

🚀 Future Improvements
- Real routing data using the Google Maps or OpenRouteService API
- Interactive map using Leaflet
- Node.js + Express + MongoDB backend with JWT authentication
- Live bus timings and metro support

👤 Author
[anushkathore](https://github.com/anushkathore)
