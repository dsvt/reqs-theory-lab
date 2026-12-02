export type Output = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  url: string;
  type: 'Paper' | 'Software' | 'Dataset' | 'Protocol';
};

// Selected publications by the lab lead and coauthors. They predate Theory Lab
// or were produced independently, so they are not described as lab outputs.
export const outputs: Output[] = [
  {
    title: 'Online multiple resource allocation problems with departures via the primal–dual approach',
    authors: 'Yusuf Amidu, Khaled Elbassioni, Adriana F. Gabor',
    venue: 'Computers & Operations Research',
    year: 2026,
    url: 'https://doi.org/10.1016/j.cor.2026.107556',
    type: 'Paper'
  },
  {
    title: 'Approximate sunflowers with convex sets',
    authors: 'Khaled Elbassioni, Rajiv Raman, Saurabh Ray, Karamjeet Singh',
    venue: 'Discrete Mathematics',
    year: 2026,
    url: 'https://doi.org/10.1016/j.disc.2026.115220',
    type: 'Paper'
  },
  {
    title: 'On the approximability of covering problem under a quadratic constraint',
    authors: 'Trung Thanh Nguyen, Khaled Elbassioni, Areg Karapetyan, Majid Khonji',
    venue: 'European Journal of Operational Research',
    year: 2026,
    url: 'https://doi.org/10.1016/j.ejor.2026.08.039',
    type: 'Paper'
  },
  {
    title: 'A Competitive Algorithm for the Online Stochastic Resource Allocation Problem with Departures',
    authors: 'Yusuf Amidu, Khaled Elbassioni, Adriana F. Gabor',
    venue: 'Computing and Combinatorics (COCOON 2026), Lecture Notes in Computer Science',
    year: 2026,
    url: 'https://doi.org/10.1007/978-981-92-3309-0_25',
    type: 'Paper'
  },
  {
    title: 'Two-Person Positive Shortest Path Games Have Nash Equilibria in Pure Stationary Strategies',
    authors: 'Endre Boros, Khaled Elbassioni, Vladimir Gurvich, Mikhail Vyalyi',
    venue: 'Dynamic Games and Applications',
    year: 2026,
    url: 'https://doi.org/10.1007/s13235-026-00699-x',
    type: 'Paper'
  },
  {
    title: 'A column generation algorithm for a stochastic location-inventory network design problem',
    authors: 'Waleed Najy, Khaled Elbassioni, Ali Diabat',
    venue: 'Operations Research Letters',
    year: 2026,
    url: 'https://doi.org/10.1016/j.orl.2025.107386',
    type: 'Paper'
  },
  {
    title: 'CODEL: Collaborative Multi-robot Parcel Delivery for Last-Mile Logistics',
    authors: 'Sumbal Malik, Majid Khonji, Khaled Elbassioni, Jorge Dias',
    venue: 'Advances in Service and Industrial Robotics, Mechanisms and Machine Science',
    year: 2025,
    url: 'https://doi.org/10.1007/978-3-032-02106-9_78',
    type: 'Paper'
  },
  {
    title: 'Online Risk-Bounded Graph-Based Local Planning for Autonomous Driving With Theoretical Guarantees',
    authors: 'Abdulrahman Ahmad, Majid Khonji, Khaled Elbassioni, Jorge Dias, Ameena Al-Sumaiti',
    venue: '2025 IEEE International Conference on Robotics and Automation (ICRA)',
    year: 2025,
    url: 'https://doi.org/10.1109/ICRA55743.2025.11128187',
    type: 'Paper'
  },
  {
    title: 'Artificial Intelligence (AI) Advanced Techniques for Real-Time Inertia Estimation in Renewable-Based Power Systems',
    authors: 'Abdullahi Oboh Muhammed, Younes J. Isbeih, Mohamed Shawky El Moursi, Khaled Elbassioni',
    venue: 'IEEE Transactions on Industry Applications',
    year: 2025,
    url: 'https://doi.org/10.1109/TIA.2024.3462690',
    type: 'Paper'
  },
  {
    title: 'Dual bounded generation: Polynomial, second-order cone and positive semidefinite matrix inequalities',
    authors: 'Khaled Elbassioni',
    venue: 'Discrete Applied Mathematics',
    year: 2025,
    url: 'https://doi.org/10.1016/j.dam.2024.12.020',
    type: 'Paper'
  },
  {
    title: 'Heuristic (S, T) Solutions via an FPTAS for a One-Warehouse Multiretailer Problem',
    authors: 'Waleed Najy, Ali Diabat, Khaled Elbassioni',
    venue: 'Operations Research',
    year: 2025,
    url: 'https://doi.org/10.1287/opre.2024.1177',
    type: 'Paper'
  },
  {
    title: 'Anti Tai mapping for unordered labeled trees',
    authors: 'Mislav Blažević, Stefan Canzar, Khaled Elbassioni, Domagoj Matijević',
    venue: 'Information Processing Letters',
    year: 2024,
    url: 'https://doi.org/10.1016/j.ipl.2023.106454',
    type: 'Paper'
  },
  {
    title: 'Approximations for generalized unsplittable flow on paths with application to power systems optimization',
    authors: 'Areg Karapetyan, Khaled Elbassioni, Majid Khonji, Sid Chi-Kin Chau',
    venue: 'Annals of Operations Research',
    year: 2023,
    url: 'https://doi.org/10.1007/s10479-022-05054-y',
    type: 'Paper'
  },
  {
    title: 'Approximation Algorithms for Cost-Robust Discrete Minimization Problems Based on Their LP-Relaxations',
    authors: 'Khaled Elbassioni',
    venue: 'LATIN 2020: Theoretical Informatics',
    year: 2021,
    url: 'https://doi.org/10.1007/978-3-030-61792-9_3',
    type: 'Paper'
  },
  {
    title: 'Towards More Practical Linear Programming-based Techniques for Algorithmic Mechanism Design',
    authors: 'Khaled Elbassioni, Kurt Mehlhorn, Fahimeh Ramezani',
    venue: 'Theory of Computing Systems',
    year: 2016,
    url: 'https://doi.org/10.1007/s00224-016-9704-2',
    type: 'Paper'
  }
];
