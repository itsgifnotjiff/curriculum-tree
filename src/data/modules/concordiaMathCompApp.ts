import type { UniversityModule } from '../../types/curriculum';

const CONCORDIA_CAL_URL = 'https://www.concordia.ca/academics/undergraduate/calendar/current.html';
const CONCORDIA_MATH_URL = 'https://www.concordia.ca/artsci/math-stats/programs/undergraduate.html';
const CONCORDIA_MACA_PDF =
  'https://www.concordia.ca/content/dam/artsci/math-stats/docs/Undergraduate/Program-PDFs/joint-major-math-stat-comp-app.pdf';

export const CONCORDIA_MACA_MODULE: UniversityModule = {
  id: 'concordia_maca',
  institution: {
    fr: 'Université Concordia',
    en: 'Concordia University',
  },
  programTitle: {
    fr: 'Majeure conjointe en Mathématiques, Statistique et Applications informatiques (MACA)',
    en: 'Joint Major in Mathematics & Statistics and Computer Applications (MACA)',
  },
  shortLabel: {
    fr: 'Concordia : Math & Applications info',
    en: 'Concordia: Math & Comp App',
  },
  familyOwnerBadge: {
    fr: 'Parcours de Maman',
    en: 'Mom’s Degree',
  },
  credits: 78,
  accentColor: '#912338',
  officialProgramUrl: CONCORDIA_MATH_URL,
  summary: {
    fr: 'Programme interdisciplinaire emblématique de Concordia (78–90 crédits entre Arts & Sciences et Gina Cody School) unissant calcul multivariable, algèbre linéaire avancée, statistique, optimisation, calcul formel symbolique et génie logiciel/algorithmique.',
    en: 'Signature interdisciplinary Concordia degree uniting the Department of Mathematics & Statistics and the Gina Cody School of Computer Science: multivariable calculus, linear algebra, applied statistics, optimization, symbolic computation, and algorithm design.',
  },
  nodes: [
    // --------------------- U1 / 200-LEVEL CORE ---------------------
    {
      id: 'con-mast-218-219',
      code: 'MAST 218 & 219',
      title: {
        fr: 'Calcul à plusieurs variables I & II (Multivariable Calculus)',
        en: 'Multivariable Calculus I & II',
      },
      subtitle: {
        fr: 'Concordia U1 — Courbes paramétriques, dérivées partielles et intégrales vectorielles',
        en: 'Concordia U1 — Vector Geometry, Partial Derivatives & Vector Integrals',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1 (6 cr.)', en: 'Concordia — U1 (6 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Séquence complète en deux volets : courbes dans R³, dérivées partielles, plans tangents, extrema sous contraintes et intégrales multiples (MAST 218), suivis des champs vectoriels, intégrales de ligne/surface et théorèmes de Green, Stokes et de la divergence (MAST 219).',
        en: 'Two-semester mastery of 3D curves, partial derivatives, constrained extrema, and multiple integrals (MAST 218), advancing to vector fields, line/surface integrals, and Green’s, Stokes’, and Divergence theorems (MAST 219).',
      },
      kidSpark: {
        fr: '« Escalader ou descendre le long du gradient d’une surface en haute dimension, c’est exactement comment s’entraînent tous les modèles d’IA modernes ! »',
        en: '“Following the steepest gradient down a high-dimensional surface (gradient descent) is the mathematical heartbeat of modern AI training!”',
      },
      keyConcepts: [
        { fr: 'Dérivées partielles, Jacobien et intégrales doubles/triples (MAST 218)', en: 'Partial derivatives, Jacobians & multiple integrals (MAST 218)' },
        { fr: 'Champs vectoriels et théorèmes de Green, Gauss et Stokes (MAST 219)', en: 'Vector fields & Green/Stokes/Divergence theorems (MAST 219)' },
      ],
      prerequisites: ['van-calc-2', 'van-linear-algebra'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'con-m218-pdf',
          title: { fr: 'Concordia — Grille officielle Joint Major Math, Stats & Computer Applications (PDF)', en: 'Concordia — Official Joint Major Math, Stats & Comp App (PDF)' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia Math & Stats',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
        {
          id: 'con-m218-cal',
          title: { fr: 'Concordia Undergraduate Calendar — Math & Computer Applications', en: 'Concordia Undergraduate Calendar' },
          url: CONCORDIA_CAL_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m218-calcplot3d',
          title: { fr: 'CalcPlot3D — Tracer et faire pivoter surfaces 3D, gradients et champs vectoriels', en: 'CalcPlot3D — Interactive 3D Multivariable Calculus Plotter' },
          url: 'https://c3d.libretexts.org/CalcPlot3D/index.html',
          provider: 'LibreTexts',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-mast-234-235',
      code: 'MAST 234 & 235',
      title: {
        fr: 'Algèbre linéaire et applications I & II (SVD, moindre carré, Jordan)',
        en: 'Linear Algebra and Applications I & II',
      },
      subtitle: {
        fr: 'Concordia U1 — Espaces euclidiens, décomposition SVD et applications numériques',
        en: 'Concordia U1 — Inner Product Spaces, Least Squares & SVD',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1 (6 cr.)', en: 'Concordia — U1 (6 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Espaces vectoriels abstraits, produits scalaires, orthogonalisation de Gram-Schmidt, moindres carrés, formes quadratiques, décomposition en valeurs singulières (SVD), chaînes de Markov et applications assistées par ordinateur.',
        en: 'Vector spaces, inner products, Gram-Schmidt orthogonalization, least-squares approximation, quadratic forms, Singular Value Decomposition (SVD), Markov chains, and computational applications.',
      },
      kidSpark: {
        fr: '« Comment compresser une photo haute résolution en ne gardant que ses directions principales d’information ? Grâce à la décomposition en valeurs singulières (SVD) ! »',
        en: '“Compress a high-res photo by keeping only its top singular values: SVD turns abstract linear algebra into visual magic!”',
      },
      keyConcepts: [
        { fr: 'Espaces préhilbertiens, Gram-Schmidt et moindres carrés (MAST 234)', en: 'Inner product spaces, Gram-Schmidt & least squares (MAST 234)' },
        { fr: 'Formes quadratiques, opérateurs auto-adjoints et SVD (MAST 235)', en: 'Quadratic forms, spectral theorem & SVD (MAST 235)' },
      ],
      prerequisites: ['van-linear-algebra'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'con-m234-pdf',
          title: { fr: 'Concordia — Joint Major Math, Stats & Computer Applications (PDF)', en: 'Concordia — Joint Major MACA Program Guide (PDF)' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia Math & Stats',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m234-svd',
          title: { fr: 'Gregory Gundersen / Interactive SVD Image Compression — Voir la SVD en direct', en: 'MIT 18.06 (Gilbert Strang) — Linear Algebra Lectures' },
          url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
          provider: 'MIT OCW (Gilbert Strang)',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-mast-232-217',
      code: 'MAST 232 & 217',
      title: {
        fr: 'Mathématiques avec calcul formel & Logique mathématique (Preuves)',
        en: 'Mathematics with Computer Algebra & Mathematical Thinking',
      },
      subtitle: {
        fr: 'Concordia U1 — Faire faire de l’algèbre exacte à l’ordinateur',
        en: 'Concordia U1 — Symbolic Computer Algebra & Rigorous Proofs',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1 (6 cr.)', en: 'Concordia — U1 (6 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Cours distinctif du parcours Concordia : utiliser des systèmes de calcul formel (Maple / SageMath / SymPy) pour explorer nombres, polynômes et géométrie exacte (MAST 232), tout en forgeant l’art de la démonstration formelle et de la logique des ensembles (MAST 217 / COMP 232).',
        en: 'Signature Concordia foundation: explore exact symbolic mathematics using computer algebra systems (MAST 232) alongside formal logic, set theory, relations, and proof writing (MAST 217 / COMP 232).',
      },
      kidSpark: {
        fr: '« Contrairement à une calculatrice ordinaire qui arrondit √2 à 1,414…, un système de calcul formel manipule √2 et π avec une précision mathématique INFINIE ! »',
        en: '“Unlike floating-point calculators that round √2, computer algebra manipulates exact symbols, polynomials, and integrals with infinite precision!”',
      },
      keyConcepts: [
        { fr: 'Systèmes de calcul formel (Maple / SymPy / SageMath) (MAST 232)', en: 'Computer algebra systems & exact computation (MAST 232)' },
        { fr: 'Logique formelle, ensembles, fonctions et preuves mathématiques (MAST 217)', en: 'Predicate logic, sets, relations & formal proofs (MAST 217)' },
      ],
      prerequisites: ['van-linear-algebra', 'van-prog-science'],
      layout: { columnOrder: 2 },
      officialLinks: [
        {
          id: 'con-m232-url',
          title: { fr: 'Concordia Math & Stats — Undergraduate Courses (MAST 232 / 217)', en: 'Concordia Math & Stats — Undergraduate Courses' },
          url: CONCORDIA_MATH_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m232-sympy',
          title: { fr: 'SymPy Live Shell — Calcul formel symbolique en Python dans le navigateur', en: 'SymPy Live — Browser Symbolic Algebra in Python' },
          url: 'https://live.sympy.org/',
          provider: 'SymPy',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-mast-221',
      code: 'MAST 221',
      title: {
        fr: 'Probabilités appliquées (Applied Probability)',
        en: 'Applied Probability',
      },
      subtitle: {
        fr: 'Concordia U1 — Modèles stochastiques et simulations Monte-Carlo',
        en: 'Concordia U1 — Stochastic Models & Monte Carlo Simulation',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1 (3 cr.)', en: 'Concordia — U1 (3 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Modèles probabilistes discrets et continus, processus de Poisson, fiabilité des systèmes, distributions multivariées et méthodes de simulation Monte-Carlo à l’ordinateur.',
        en: 'Discrete and continuous probability models, Poisson processes, system reliability, joint distributions, and computer-based Monte Carlo simulations.',
      },
      kidSpark: {
        fr: '« Comment estimer la valeur de π simplement en lançant des gouttes de pluie au hasard sur un carré ? Bienvenue dans les méthodes de Monte-Carlo ! »',
        en: '“Estimate π or price complex risk by firing millions of random darts in code: welcome to Monte Carlo simulation!”',
      },
      keyConcepts: [
        { fr: 'Lois de Poisson, exponentielle, gamma et normale multivariée', en: 'Poisson, exponential, gamma & normal models' },
        { fr: 'Méthodes de Monte-Carlo et génération de nombres pseudo-aléatoires', en: 'Monte Carlo simulation & random variate generation' },
      ],
      prerequisites: ['van-prob-stats', 'van-calc-2'],
      layout: { columnOrder: 3 },
      officialLinks: [
        {
          id: 'con-m221-url',
          title: { fr: 'Concordia — MAST 221 Applied Probability', en: 'Concordia — MAST 221 Applied Probability' },
          url: CONCORDIA_MATH_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m221-seeing',
          title: { fr: 'Seeing Theory — Simulations interactives de Monte-Carlo et lois continues', en: 'Seeing Theory — Interactive Probability Distributions' },
          url: 'https://seeing-theory.brown.edu/',
          provider: 'Brown University (FR/EN)',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'con-comp-248-249',
      code: 'COMP 248 & 249',
      title: {
        fr: 'Programmation orientée objet I & II (Génie logiciel fondamental)',
        en: 'Object-Oriented Programming I & II',
      },
      subtitle: {
        fr: 'Concordia U1 (Gina Cody School) — Polymorphisme, exceptions et généricité',
        en: 'Concordia U1 (Gina Cody School) — Inheritance, Polymorphism & Generics',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1 (6.5 cr.)', en: 'Concordia — U1 (6.5 cr.)' },
      ageRange: '19–20',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Séquence pilier de la Gina Cody School : conception orientée objet rigoureuse en Java, encapsulation, héritage, polymorphisme, interfaces, gestion des exceptions, récursion, flux de fichiers et structures génériques.',
        en: 'Core Gina Cody School sequence: rigorous Java OOP design, encapsulation, inheritance, polymorphism, interfaces, exception handling, file I/O, recursion, and generic collections.',
      },
      kidSpark: {
        fr: '« Le polymorphisme permet d’écrire un seul moteur capable d’animer cent types d’objets différents qui obéissent chacun à leurs propres règles ! »',
        en: '“Polymorphism lets one clean engine orchestrate dozens of distinct object types seamlessly—the backbone of large-scale software!”',
      },
      keyConcepts: [
        { fr: 'Classes, héritage, interfaces et polymorphisme (COMP 248/249)', en: 'Classes, inheritance, interfaces & polymorphism' },
        { fr: 'Récursion, généricité et structures linéaires dynamiques', en: 'Recursion, generics & dynamic data structures' },
      ],
      prerequisites: ['van-prog-science'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'con-c248-url',
          title: { fr: 'Concordia Gina Cody School — Computer Science Calendar', en: 'Concordia Gina Cody School — Computer Science Calendar' },
          url: CONCORDIA_CAL_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c248-refactoring',
          title: { fr: 'Refactoring.Guru — Patrons de conception orientés objet illustrés (FR/EN)', en: 'Refactoring.Guru — Illustrated Design Patterns (FR/EN)' },
          url: 'https://refactoring.guru/fr/design-patterns',
          urlFr: 'https://refactoring.guru/fr/design-patterns',
          urlEn: 'https://refactoring.guru/design-patterns',
          provider: 'Refactoring.Guru',
          category: 'reference',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'con-comp-228-346',
      code: 'COMP 228 & 346',
      title: {
        fr: 'Architecture matérielle des ordinateurs & Systèmes d’exploitation',
        en: 'System Hardware & Operating Systems',
      },
      subtitle: {
        fr: 'Concordia U1–U2 — Du processeur et de l’assembleur au multitâche',
        en: 'Concordia U1–U2 — CPU Pipelines, Caches, Threads & Concurrency',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'Concordia — U1/U2 (7 cr.)', en: 'Concordia — U1/U2 (7 cr.)' },
      ageRange: '19–21',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Logique numérique, jeu d’instructions processeur (ISA), assembleur, hiérarchie de mémoire cache (COMP 228) puis ordonnancement de processus, threads concurrents, sémaphores, interblocages (deadlocks) et mémoire virtuelle (COMP 346).',
        en: 'Digital logic, CPU instruction sets, assembly, and cache hierarchies (COMP 228) advancing to OS kernels, threads, synchronization/semaphores, deadlocks, and virtual memory (COMP 346).',
      },
      kidSpark: {
        fr: '« Comment un ordinateur fait-il tourner 200 programmes en même temps sans qu’ils s’écrasent la mémoire les uns des autres ? »',
        en: '“How does an OS juggle hundreds of simultaneous programs without deadlocking or trampling each other’s memory?”',
      },
      keyConcepts: [
        { fr: 'Architecture CPU, assembleur et mémoire cache (COMP 228)', en: 'CPU architecture, assembly & cache hierarchy (COMP 228)' },
        { fr: 'Concurrence, sémaphores, ordonnancement et mémoire virtuelle (COMP 346)', en: 'Concurrency, semaphores & virtual memory (COMP 346)' },
      ],
      prerequisites: ['van-prog-science'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'con-c228-url',
          title: { fr: 'Concordia Undergraduate Calendar — COMP 228 & COMP 346', en: 'Concordia Calendar — COMP 228 & COMP 346' },
          url: CONCORDIA_CAL_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c228-nand2tetris',
          title: { fr: 'Nand to Tetris — Construire un processeur et un OS complet à partir de portes NAND !', en: 'From Nand to Tetris — Build a Modern Computer from First Principles' },
          url: 'https://www.nand2tetris.org/',
          provider: 'Nand2Tetris',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },

    // --------------------- U2-U3 / 300 & 400-LEVEL ADVANCED ---------------------
    {
      id: 'con-comp-339',
      code: 'COMP 339 / MATH 339',
      title: {
        fr: 'Combinatoire et théorie des graphes (Combinatorics)',
        en: 'Combinatorics',
      },
      subtitle: {
        fr: 'Concordia U2 — Cours conjoint Mathématiques & Informatique',
        en: 'Concordia U2 — Cross-Listed Math & Computer Science Core',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U2 (3 cr.)', en: 'Concordia — U2 (3 cr.)' },
      ageRange: '20–21',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Fonctions génératrices, principe d’inclusion-exclusion, relations de récurrence, coloration de graphes, couplages optimaux, arbres et réseaux combinatoires.',
        en: 'Generating functions, inclusion-exclusion principle, recurrence relations, graph coloring, matchings, planar graphs, and combinatorial optimization.',
      },
      kidSpark: {
        fr: '« Pourquoi 4 couleurs suffisent-elles TOUJOURS pour colorier n’importe quelle carte géographique du monde sans que deux pays voisins aient la même couleur ? »',
        en: '“Why are 4 colors ALWAYS enough to color any map so no bordering countries match—the famous theorem first proved with help from a computer?”',
      },
      keyConcepts: [
        { fr: 'Fonctions génératrices et inclusion-exclusion', en: 'Generating functions & inclusion-exclusion' },
        { fr: 'Coloration de graphes, couplages bipartis et planarité', en: 'Graph coloring, matchings & planarity' },
      ],
      prerequisites: ['con-mast-232-217', 'con-mast-221'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'con-c339-pdf',
          title: { fr: 'Concordia — COMP 339 / MATH 339 Combinatorics', en: 'Concordia — COMP 339 / MATH 339 Combinatorics' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia University',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c339-3b1b-genfunc',
          title: { fr: '3Blue1Brown — Olympiades combinatoires et fonctions génératrices', en: '3Blue1Brown — Olympiad Combinatorics & Generating Functions' },
          url: 'https://www.3blue1brown.com/lessons/olympiad-level-counting',
          provider: '3Blue1Brown',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-mast-333',
      code: 'MAST 333',
      title: {
        fr: 'Statistique appliquée et modélisation linéaire (Applied Statistics)',
        en: 'Applied Statistics',
      },
      subtitle: {
        fr: 'Concordia U2–U3 — Régression multiple, ANOVA et science des données',
        en: 'Concordia U2–U3 — Linear Models, Regression, ANOVA & R',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U2/U3 (3 cr.)', en: 'Concordia — U2/U3 (3 cr.)' },
      ageRange: '20–22',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Modèles de régression linéaire simple et multiple sous forme matricielle, analyse des résidus, analyse de la variance (ANOVA), sélection de variables et programmation statistique (R / Python).',
        en: 'Matrix formulation of simple and multiple linear regression, residual diagnostics, analysis of variance (ANOVA), experimental design, and statistical computing in R/Python.',
      },
      kidSpark: {
        fr: '« Comment distinguer une vraie relation de cause à effet d’une coïncidence trompeuse dans des données réelles ? »',
        en: '“How do data scientists separate genuine signal and causation from noisy coincidences in real-world datasets?”',
      },
      keyConcepts: [
        { fr: 'Régression linéaire multiple matricielle (β̂ = (XᵀX)⁻¹Xᵀy)', en: 'Matrix multiple linear regression & diagnostics' },
        { fr: 'ANOVA, plans d’expériences et sélection de modèles', en: 'ANOVA, experimental design & model selection' },
      ],
      prerequisites: ['con-mast-221', 'con-mast-234-235'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'con-m333-url',
          title: { fr: 'Concordia Math & Stats — MAST 333 Applied Statistics', en: 'Concordia Math & Stats — MAST 333' },
          url: CONCORDIA_MATH_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m333-statquest',
          title: { fr: 'StatQuest (Josh Starmer) — Modèles linéaires, statistique et ML expliqués clairement', en: 'StatQuest with Josh Starmer — Linear Models & Statistics Clearly Explained' },
          url: 'https://statquest.org/',
          provider: 'StatQuest',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-mast-324',
      code: 'MAST 324',
      title: {
        fr: 'Introduction à l’optimisation (Programmation linéaire & convexe)',
        en: 'Introduction to Optimization',
      },
      subtitle: {
        fr: 'Concordia U2–U3 — Algorithme du simplexe, dualité et descente de gradient',
        en: 'Concordia U2–U3 — Simplex Method, Duality & Nonlinear Optimization',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U2/U3 (3 cr.)', en: 'Concordia — U2/U3 (3 cr.)' },
      ageRange: '20–22',
      subject: 'math',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Programmation linéaire, géométrie des polyèdres convexes, algorithme du simplexe, théorème de dualité, analyse de sensibilité et méthodes d’optimisation non linéaire avec et sans contraintes (Karush-Kuhn-Tucker).',
        en: 'Linear programming, convex polyhedra, the Simplex algorithm, duality theory, sensitivity analysis, gradient/Newton methods, and Karush-Kuhn-Tucker (KKT) conditions.',
      },
      kidSpark: {
        fr: '« Planifier les vols d’une compagnie aérienne, répartir l’hydroélectricité du Québec ou entraîner un modèle statistique : tout est un problème d’optimisation ! »',
        en: '“Routing airlines, balancing Hydro-Québec’s power grid, and fitting ML models all boil down to mathematical optimization!”',
      },
      keyConcepts: [
        { fr: 'Programmation linéaire, algorithme du simplexe et dualité', en: 'Linear programming, Simplex & duality theorems' },
        { fr: 'Optimisation convexe, méthode de Newton et conditions KKT', en: 'Convex optimization, Newton’s method & KKT conditions' },
      ],
      prerequisites: ['con-mast-218-219', 'con-mast-234-235'],
      layout: { columnOrder: 2 },
      officialLinks: [
        {
          id: 'con-m324-url',
          title: { fr: 'Concordia Math & Stats — MAST 324 Introduction to Optimization', en: 'Concordia Math & Stats — MAST 324' },
          url: CONCORDIA_MATH_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-m324-distill',
          title: { fr: 'Distill.pub — Why Momentum Really Works (Visualisation interactive de l’optimisation)', en: 'Distill.pub — Interactive Visual Guide to Gradient Optimization' },
          url: 'https://distill.pub/2017/momentum/',
          provider: 'Distill',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-comp-352',
      code: 'COMP 352',
      title: {
        fr: 'Structures de données et algorithmes (Data Structures & Algorithms)',
        en: 'Data Structures and Algorithms',
      },
      subtitle: {
        fr: 'Concordia U2 — Arbres équilibrés AVL, tables de hachage et graphes',
        en: 'Concordia U2 — AVL/B-Trees, Priority Queues, Hashing & Graphs',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U2 (3 cr.)', en: 'Concordia — U2 (3 cr.)' },
      ageRange: '20–21',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Analyse asymptotique rigoureuse, files de priorité (heaps), arbres binaires auto-équilibrés (AVL, Red-Black, B-Trees pour bases de données), hachage avancé, tris optimaux et algorithmes fondamentaux de graphes.',
        en: 'Asymptotic complexity, heaps & priority queues, self-balancing search trees (AVL, Red-Black, B-Trees), collision-resistant hashing, sorting lower bounds, and graph algorithms.',
      },
      kidSpark: {
        fr: '« Les B-Trees de COMP 352 sont la raison pour laquelle une base de données retrouve une transaction parmi des milliards en une fraction de milliseconde ! »',
        en: '“Self-balancing AVL and B-Trees are why every database on Earth can locate one record among billions in microseconds!”',
      },
      keyConcepts: [
        { fr: 'Arbres auto-équilibrés (AVL, Red-Black, B-Trees) et tas binaires', en: 'Self-balancing AVL/B-Trees & binary heaps' },
        { fr: 'Tables de hachage, graphes et bornes inférieures de tri Ω(n log n)', en: 'Hash tables, graph traversals & Ω(n log n) sorting bounds' },
      ],
      prerequisites: ['con-comp-248-249', 'con-mast-232-217'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'con-c352-url',
          title: { fr: 'Concordia Gina Cody School — COMP 352 Data Structures & Algorithms', en: 'Concordia Calendar — COMP 352' },
          url: CONCORDIA_CAL_URL,
          provider: 'Concordia University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c352-usfca',
          title: { fr: 'USFCA Data Structure Visualizations — Tester rotations AVL et B-Trees pas à pas', en: 'USFCA Data Structure Visualizations — Interactive AVL & B-Trees' },
          url: 'https://www.cs.usfca.edu/~galles/visualization/Algorithms.html',
          provider: 'University of San Francisco',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-comp-361',
      code: 'COMP 361 / MAST 334',
      title: {
        fr: 'Méthodes numériques (Elementary Numerical Methods)',
        en: 'Elementary Numerical Methods',
      },
      subtitle: {
        fr: 'Concordia U2–U3 — Résolution numérique d’équations, splines et matrices',
        en: 'Concordia U2–U3 — Root Finding, Interpolation & Numerical Linear Algebra',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U2/U3 (3 cr.)', en: 'Concordia — U2/U3 (3 cr.)' },
      ageRange: '20–22',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Propagation des erreurs d’arrondi, recherche de racines (Newton-Raphson, sécante), interpolation polynomiale et par splines cubiques, intégration numérique (Simpson, Gauss) et résolution matricielle stable.',
        en: 'Floating-point error propagation, root-finding (Newton-Raphson, secant), Lagrange & cubic spline interpolation, Gaussian quadrature, and numerical linear algebra.',
      },
      kidSpark: {
        fr: '« Les courbes lisses des polices de caractères et des voitures dessinées en CAO sont toutes des splines polynomiales nées de l’analyse numérique ! »',
        en: '“Every smooth font curve on your screen and every sculpted Pixar character surface is built from numerical splines and Bézier polynomials!”',
      },
      keyConcepts: [
        { fr: 'Méthode de Newton-Raphson, conditionnement et stabilité numérique', en: 'Newton-Raphson, conditioning & numerical stability' },
        { fr: 'Splines cubiques, quadrature numérique et systèmes linéaires', en: 'Cubic splines, numerical integration & matrix solvers' },
      ],
      prerequisites: ['con-mast-218-219', 'con-mast-234-235', 'con-comp-248-249'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'con-c361-pdf',
          title: { fr: 'Concordia — COMP 361 / MAST 334 Numerical Methods', en: 'Concordia — COMP 361 / MAST 334' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia University',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c361-bezier',
          title: { fr: 'Freya Holmér / Pomax — La beauté mathématique des courbes de Bézier et des splines', en: 'A Primer on Bézier Curves & Splines (Interactive)' },
          url: 'https://pomax.github.io/bezierinfo/',
          provider: 'Pomax',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'con-comp-367',
      code: 'COMP 367 / MAST 332',
      title: {
        fr: 'Techniques de calcul symbolique (Symbolic Computation)',
        en: 'Techniques in Symbolic Computation',
      },
      subtitle: {
        fr: 'Concordia U3 — Joyau du parcours Math & Computer Applications !',
        en: 'Concordia U3 — Crown Jewel of Computer Algebra!',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U3 (3 cr.)', en: 'Concordia — U3 (3 cr.)' },
      ageRange: '21–22',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Comment programmer un moteur comme WolframAlpha ou Maple ? Arithmétique exacte sur grands entiers, algorithme d’Euclide étendu, restes chinois, corps finis, factorisation de polynômes (Berlekamp) et bases de Gröbner.',
        en: 'How do engines like WolframAlpha, Maple, and SageMath work inside? Arbitrary-precision arithmetic, Chinese Remainder Theorem, finite fields, fast polynomial GCD/factorization, and Gröbner bases.',
      },
      kidSpark: {
        fr: '« Apprendre les algorithmes secrets qui permettent à un ordinateur de factoriser des polynômes géants et de résoudre des systèmes algébriques exacts ! »',
        en: '“Peek under the hood of WolframAlpha: discover how algorithms factor giant polynomials over finite fields and compute Gröbner bases!”',
      },
      keyConcepts: [
        { fr: 'Arithmétique multiprécision, théorème des restes chinois et corps finis', en: 'Arbitrary-precision arithmetic, CRT & finite fields' },
        { fr: 'PGCD et factorisation rapide de polynômes + bases de Gröbner', en: 'Symbolic polynomial factorization & Gröbner bases' },
      ],
      prerequisites: ['con-mast-232-217', 'con-mast-234-235', 'con-comp-352'],
      layout: { columnOrder: 2 },
      officialLinks: [
        {
          id: 'con-c367-pdf',
          title: { fr: 'Concordia — COMP 367 / MAST 332 Techniques in Symbolic Computation', en: 'Concordia — COMP 367 / MAST 332 Symbolic Computation' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia University',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c367-sagemath',
          title: { fr: 'SageMathCell — Exécuter du calcul algébrique symbolique avancé en ligne', en: 'SageMathCell — Open-Source Symbolic Algebra Playground' },
          url: 'https://sagecell.sagemath.org/',
          provider: 'SageMath',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'con-comp-465-331',
      code: 'COMP 465 & MAST 331',
      title: {
        fr: 'Conception et analyse d’algorithmes & Modélisation mathématique (Synthèse)',
        en: 'Design & Analysis of Algorithms & Mathematical Modelling',
      },
      subtitle: {
        fr: 'Concordia U3 — Couronnement du parcours de Maman !',
        en: 'Concordia U3 — MACA Synthesis Capstone (Mom’s Degree!)',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'Concordia — U3 Synthèse (6 cr.)', en: 'Concordia — U3 Synthesis (6 cr.)' },
      ageRange: '21–22',
      subject: 'cs',
      pathways: ['uni_concordia_maca'],
      moduleId: 'concordia_maca',
      description: {
        fr: 'Couronnement du diplôme Concordia : programmation dynamique avancée, algorithmes gloutons/probabilistes, NP-complétude (COMP 465) conjugués à la modélisation mathématique complète de systèmes réels (épidémiologie, finance, réseaux, écologie — MAST 331).',
        en: 'Culmination of Concordia’s MACA pathway: advanced dynamic programming, randomized/approximation algorithms, and NP-completeness (COMP 465) united with real-world mathematical modelling across science, networks, and economics (MAST 331).',
      },
      kidSpark: {
        fr: '« Le sommet de l’arbre Concordia : transformer un problème complexe du monde réel en modèle mathématique élégant, puis concevoir l’algorithme optimal pour le résoudre ! »',
        en: '“The summit of Concordia’s Math & Computer Applications constellation: translating messy reality into pure math models and optimal algorithms!”',
      },
      keyConcepts: [
        { fr: 'Programmation dynamique, algorithmes probabilistes et NP-complétude (COMP 465)', en: 'Advanced algorithm design, randomized algorithms & P vs. NP (COMP 465)' },
        { fr: 'Modélisation mathématique discrète, continue et stochastique (MAST 331)', en: 'Discrete, continuous & stochastic mathematical modelling (MAST 331)' },
      ],
      prerequisites: ['con-comp-352', 'con-comp-339', 'con-mast-324', 'con-comp-361'],
      layout: { columnOrder: 3 },
      officialLinks: [
        {
          id: 'con-c465-pdf',
          title: { fr: 'Concordia — Joint Major Math, Stats & Computer Applications (COMP 465 & MAST 331)', en: 'Concordia — Joint Major MACA Requirements (PDF)' },
          url: CONCORDIA_MACA_PDF,
          provider: 'Concordia University',
          category: 'official_pdf',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'con-c465-verit-pnp',
          title: { fr: 'ScienceÉtonnante — Le problème P = NP (Le plus grand mystère de l’informatique)', en: 'ScienceÉtonnante — The P vs. NP Problem Explained (FR)' },
          url: 'https://www.youtube.com/@ScienceEtonnante',
          provider: 'ScienceÉtonnante',
          category: 'video',
          languageBadge: 'FR',
        },
        {
          id: 'con-c465-explorables',
          title: { fr: 'Explorable Explanations — Galerie de modèles mathématiques et simulations interactives', en: 'Explorable Explanations — Interactive Modelling Hub' },
          url: 'https://explorabl.es/',
          provider: 'Nicky Case & Community',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
  ],
};
