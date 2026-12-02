export type NewsLink = {
  label: string;
  href: string;
};

export type NewsItem = {
  slug: string;
  publishedOn: string;
  title: string;
  summary: string;
  category: 'Publication' | 'Project' | 'Talk' | 'People';
  publicationTitle?: string;
  authors?: string[];
  venue?: string;
  body?: string[];
  links?: NewsLink[];
};

// Publication dates are the publisher's first online (or issue) date, so items
// added later are back-dated to when the paper actually appeared.
export const newsItems: NewsItem[] = [
  {
    slug: 'online-multiple-resource-allocation-departures-cor',
    publishedOn: '2026-05-30',
    category: 'Publication',
    title: 'Primal–dual algorithms for online resource allocation with departures in Computers & Operations Research',
    summary:
      'Yusuf Amidu, Khaled Elbassioni, and Adriana F. Gabor extend the online primal–dual method to allocation problems in which requests use several resources and later release them.',
    publicationTitle: 'Online multiple resource allocation problems with departures via the primal–dual approach',
    authors: ['Yusuf Amidu', 'Khaled Elbassioni', 'Adriana F. Gabor'],
    venue: 'Computers & Operations Research, vol. 194, 107556 (2026)',
    body: [
      'Many allocation systems must decide on each request as it arrives, without knowing what will come next: cloud and network capacity, bookings, and shared infrastructure are typical examples. When accepted requests also depart and return their resources, capacity is freed over time and the analysis of an online algorithm becomes harder.',
      'The paper studies online allocation of multiple resources with departures and develops algorithms through the primal–dual approach, which derives decisions and performance guarantees together from a linear-programming relaxation of the problem.'
    ],
    links: [
      { label: 'Read the paper (DOI)', href: 'https://doi.org/10.1016/j.cor.2026.107556' },
      { label: 'arXiv preprint', href: 'https://arxiv.org/abs/2510.04737' }
    ]
  },
  {
    slug: 'approximate-sunflowers-convex-sets-discrete-mathematics',
    publishedOn: '2026-05-19',
    category: 'Publication',
    title: 'Approximate sunflowers with convex sets in Discrete Mathematics',
    summary:
      'Khaled Elbassioni, Rajiv Raman, Saurabh Ray, and Karamjeet Singh study approximate sunflower structures in families of convex sets.',
    publicationTitle: 'Approximate sunflowers with convex sets',
    authors: ['Khaled Elbassioni', 'Rajiv Raman', 'Saurabh Ray', 'Karamjeet Singh'],
    venue: 'Discrete Mathematics, vol. 349, 115220 (2026)',
    body: [
      'A sunflower is a family of sets whose pairwise intersections are all the same core. Sunflower lemmas guarantee such structure inside large set systems and are a recurring tool in combinatorics and theoretical computer science.',
      'The paper investigates approximate versions of this structure for families of convex sets, connecting the combinatorial notion with geometric settings.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1016/j.disc.2026.115220' }]
  },
  {
    slug: 'covering-quadratic-constraint-ejor',
    publishedOn: '2026-08-01',
    category: 'Publication',
    title: 'Approximability of covering under a quadratic constraint in the European Journal of Operational Research',
    summary:
      'Trung Thanh Nguyen, Khaled Elbassioni, Areg Karapetyan, and Majid Khonji analyse how well a covering problem with a quadratic constraint can be approximated.',
    publicationTitle: 'On the approximability of covering problem under a quadratic constraint',
    authors: ['Trung Thanh Nguyen', 'Khaled Elbassioni', 'Areg Karapetyan', 'Majid Khonji'],
    venue: 'European Journal of Operational Research (2026)',
    body: [
      'Covering problems ask for a cheapest selection of items that meets a requirement. Replacing the usual linear requirement with a quadratic one captures settings such as power systems, where quantities combine non-linearly, but makes the problem harder to solve and to approximate.',
      'The paper studies the approximability of this covering problem, continuing the authors’ line of work on approximation algorithms for optimization problems that arise in power and resource allocation.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1016/j.ejor.2026.08.039' }]
  },
  {
    slug: 'online-stochastic-resource-allocation-cocoon-2026',
    publishedOn: '2026-07-15',
    category: 'Publication',
    title: 'Competitive algorithm for online stochastic resource allocation with departures at COCOON 2026',
    summary:
      'Yusuf Amidu, Khaled Elbassioni, and Adriana F. Gabor present a competitive online algorithm for stochastic resource allocation in which allocated requests later depart.',
    publicationTitle: 'A Competitive Algorithm for the Online Stochastic Resource Allocation Problem with Departures',
    authors: ['Yusuf Amidu', 'Khaled Elbassioni', 'Adriana F. Gabor'],
    venue: 'Computing and Combinatorics (COCOON 2026), Lecture Notes in Computer Science, pp. 329–341',
    body: [
      'The paper considers online resource allocation where requests arrive according to a stochastic model and release their resources when they depart. It gives an algorithm whose performance is bounded relative to an optimal solution that knows the future, a guarantee known as a competitive ratio.',
      'The work complements the authors’ primal–dual treatment of the multiple-resource problem in Computers & Operations Research.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1007/978-981-92-3309-0_25' }]
  },
  {
    slug: 'positive-shortest-path-games-nash-equilibria',
    publishedOn: '2026-02-18',
    category: 'Publication',
    title: 'Two-person positive shortest path games have pure stationary Nash equilibria',
    summary:
      'Endre Boros, Khaled Elbassioni, Vladimir Gurvich, and Mikhail Vyalyi prove that every finite two-person shortest path game with positive costs has a Nash equilibrium in pure stationary strategies, computable in polynomial time.',
    publicationTitle: 'Two-Person Positive Shortest Path Games Have Nash Equilibria in Pure Stationary Strategies',
    authors: ['Endre Boros', 'Khaled Elbassioni', 'Vladimir Gurvich', 'Mikhail Vyalyi'],
    venue: 'Dynamic Games and Applications, vol. 16, pp. 1097–1115 (2026)',
    body: [
      'In a shortest path game, players move a token through a directed graph and each pays a local cost for every move. The paper shows that when every move has positive cost for each player, a finite two-person game always has a Nash equilibrium in pure stationary strategies, and that such an equilibrium can be computed in polynomial time.',
      'The existence result extends to infinite graphs with finite out-degrees. The proof also characterises the type of equilibrium: a terminal equilibrium exists when at least one player can guarantee reaching a terminal, and otherwise a cyclic equilibrium of infinite cost exists.'
    ],
    links: [
      { label: 'Read the paper (DOI)', href: 'https://doi.org/10.1007/s13235-026-00699-x' },
      { label: 'arXiv preprint', href: 'https://arxiv.org/abs/2410.09257' }
    ]
  },
  {
    slug: 'column-generation-location-inventory-orl',
    publishedOn: '2025-10-30',
    category: 'Publication',
    title: 'Column generation for stochastic location-inventory network design in Operations Research Letters',
    summary:
      'Waleed Najy, Khaled Elbassioni, and Ali Diabat develop a column generation algorithm for designing supply networks that jointly decide facility locations and inventory under uncertain demand.',
    publicationTitle: 'A column generation algorithm for a stochastic location-inventory network design problem',
    authors: ['Waleed Najy', 'Khaled Elbassioni', 'Ali Diabat'],
    venue: 'Operations Research Letters, vol. 64, 107386 (2026)',
    body: [
      'Location-inventory problems couple two decisions that are usually made separately: where to open facilities and how much inventory each should hold when demand is random. The coupled model is large and difficult to solve directly.',
      'The paper gives a column generation algorithm, which solves the problem by generating only the promising parts of a very large formulation. It continues the authors’ work on inventory and supply-chain optimization, including their 2025 Operations Research paper on the one-warehouse multiretailer problem.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1016/j.orl.2025.107386' }]
  },
  {
    slug: 'codel-multi-robot-parcel-delivery',
    publishedOn: '2025-09-02',
    category: 'Publication',
    title: 'CODEL: collaborative multi-robot parcel delivery for last-mile logistics',
    summary:
      'Sumbal Malik, Majid Khonji, Khaled Elbassioni, and Jorge Dias present CODEL, an approach to coordinating multiple robots for last-mile parcel delivery.',
    publicationTitle: 'CODEL: Collaborative Multi-robot Parcel Delivery for Last-Mile Logistics',
    authors: ['Sumbal Malik', 'Majid Khonji', 'Khaled Elbassioni', 'Jorge Dias'],
    venue: 'Advances in Service and Industrial Robotics, Mechanisms and Machine Science, pp. 706–714 (2025)',
    body: [
      'The last mile is often the most expensive part of parcel delivery. The paper studies how a team of robots can collaborate on deliveries, turning task assignment and routing for multiple robots into a coordinated optimization problem.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1007/978-3-032-02106-9_78' }]
  },
  {
    slug: 'risk-bounded-local-planning-icra-2025',
    publishedOn: '2025-05-19',
    category: 'Publication',
    title: 'Risk-bounded local planning for autonomous driving with theoretical guarantees at ICRA 2025',
    summary:
      'PhD student Abdulrahman Ahmad and coauthors reduce risk-bounded motion planning to an online multiple-choice knapsack problem and solve it with online algorithms that guarantee how risk is allocated across a mission.',
    publicationTitle: 'Online Risk-Bounded Graph-Based Local Planning for Autonomous Driving With Theoretical Guarantees',
    authors: ['Abdulrahman Ahmad', 'Majid Khonji', 'Khaled Elbassioni', 'Jorge Dias', 'Ameena Al-Sumaiti'],
    venue: '2025 IEEE International Conference on Robotics and Automation (ICRA), pp. 16685–16691',
    body: [
      'An autonomous vehicle must keep making safe, real-time decisions in a dynamic environment. The paper fixes a risk budget for the whole mission, reflecting a user-defined driving style, and assigns a risk bound to every planning decision so that the total risk consumed stays within budget.',
      'Candidate paths come from constrained shortest-path problems on a spatial lattice graph that respects the vehicle’s curvature limits. Choosing among them over time is reduced to an online multiple-choice knapsack problem, solved with online algorithms that carry theoretical guarantees on risk allocation. Experiments show improvements in the planning objective without violating safety constraints.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1109/ICRA55743.2025.11128187' }]
  },
  {
    slug: 'real-time-inertia-estimation-ieee-tia',
    publishedOn: '2024-09-17',
    category: 'Publication',
    title: 'Deep-learning ensemble for real-time inertia estimation in IEEE Transactions on Industry Applications',
    summary:
      'Abdullahi Oboh Muhammed, Younes J. Isbeih, Mohamed Shawky El Moursi, and Khaled Elbassioni propose an ensemble of hybrid deep networks that estimates time-varying grid inertia in real time.',
    publicationTitle: 'Artificial Intelligence (AI) Advanced Techniques for Real-Time Inertia Estimation in Renewable-Based Power Systems',
    authors: ['Abdullahi Oboh Muhammed', 'Younes J. Isbeih', 'Mohamed Shawky El Moursi', 'Khaled Elbassioni'],
    venue: 'IEEE Transactions on Industry Applications, vol. 61, pp. 2604–2619 (2025)',
    body: [
      'As renewable generation replaces synchronous machines, grid inertia falls and varies over time, and estimating it accurately becomes critical for stability. The paper combines hybrid LSTM–MLP, ConvLSTM, and TCN–LSTM networks in a two-stage ensemble for real-time inertia estimation.',
      'On a modified IEEE 39-bus system, the ensemble reduces root mean squared error relative to each individual network and remains accurate when input variables are missing or noisy.'
    ],
    links: [{ label: 'Read the paper (DOI)', href: 'https://doi.org/10.1109/TIA.2024.3462690' }]
  }
];
