# smart_route
 smart_route, a multi-modal route planner that recommends the cheapest, fastest and balanced combinations of bus, metro, walking, rickshaw and cab. Implemented a route-scoring engine with budget filtering and priority-based recommendation, plus a login system and a responsive UI with dark mode.
Smart Route helps commuters find the best way to travel by combining transport modes instead of relying on a single one. For a trip like Pune Railway Station to Hinjawadi, it may suggest Bus → Walk → Rickshaw rather than an expensive direct cab.

Users sign up, enter a start point, destination, budget and priority (Save Money or Save Time), and get several route options. Each shows the modes used, estimated time, cost, distance and number of transfers.

Under the hood, a route engine estimates road distance with the haversine formula. It builds candidate routes from templates, calculates time and fare per leg, and tags the Cheapest, Fastest and Balanced options. It then recommends the best route within the user's budget for their chosen priority.

Tech: HTML5, CSS3, JavaScript (ES6), Web Crypto API (SHA-256), localStorage
Highlights: modular code structure, budget-aware recommendation logic, responsive layout, automatic dark mode
