import type { UniversityModule } from '../../types/curriculum';

const MCGILL_CAT_URL = 'https://coursecatalogue.mcgill.ca/';
const MCGILL_PHYS_URL = 'https://www.physics.mcgill.ca/ugrad/programs.html';
const MCGILL_CS_URL = 'https://www.cs.mcgill.ca/undergrad/programs/';

export const MCGILL_PHYSICS_CS_MODULE: UniversityModule = {
  id: 'mcgill_phys_cs',
  institution: {
    fr: 'Université McGill',
    en: 'McGill University',
  },
  programTitle: {
    fr: 'B.Sc. Majeure conjointe en Physique et Informatique (Joint Major Physics & Computer Science)',
    en: 'B.Sc. Joint Major in Physics and Computer Science',
  },
  shortLabel: {
    fr: 'McGill : Physique & Info',
    en: 'McGill: Physics & CS',
  },
  familyOwnerBadge: {
    fr: 'Parcours de Papa',
    en: 'Dad’s Degree',
  },
  credits: 66,
  accentColor: '#ed1b2f',
  officialProgramUrl: MCGILL_PHYS_URL,
  summary: {
    fr: 'Programme exigeant de 66 crédits unissant la physique fondamentale (mécanique analytique, électromagnétisme, mécanique quantique, traitement du signal) et l’informatique théorique et appliquée, culminant avec le projet conjoint PHYS 489.',
    en: 'Rigorous 66-credit B.Sc. uniting core analytical and experimental physics (mechanics, E&M, signal processing, quantum mechanics) with theoretical and systems computer science, culminating in the PHYS 489 joint research project.',
  },
  nodes: [
    // --------------------- U1 / 200-LEVEL CORE ---------------------
    {
      id: 'mcg-math-222-223',
      code: 'MATH 222 & 223',
      title: {
        fr: 'Calcul 3 (Multivariable) & Algèbre linéaire abstraite',
        en: 'Calculus 3 & Linear Algebra',
      },
      subtitle: {
        fr: 'McGill U1 — Espaces vectoriels, valeurs propres et surfaces 3D',
        en: 'McGill U1 — Vector Spaces, Eigenvalues & Multivariable Surfaces',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (6 cr.)', en: 'McGill — U1 (6 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Séries entières, dérivées partielles, multiplicateurs de Lagrange et intégrales multiples (MATH 222) conjugués aux espaces vectoriels abstraits, théorème du rang, diagonalisation et théorème spectral (MATH 223).',
        en: 'Partial derivatives, gradients, Lagrange multipliers, and multiple integrals (MATH 222) paired with abstract vector spaces, eigenvalues/eigenvectors, orthogonality, and spectral theory (MATH 223).',
      },
      kidSpark: {
        fr: '« Les vecteurs propres (eigenvectors) de MATH 223 deviennent directement les états d’énergie quantifiés des atomes dans PHYS 357 ! »',
        en: '“The eigenvalues and eigenvectors you prove in MATH 223 turn out to be the exact quantized energy levels of atoms in Quantum Physics!”',
      },
      keyConcepts: [
        { fr: 'Gradient, dérivée directionnelle et multiplicateurs de Lagrange (MATH 222)', en: 'Gradients, Lagrange multipliers & multiple integrals (MATH 222)' },
        { fr: 'Espaces vectoriels abstraits, valeurs propres et diagonalisation (MATH 223)', en: 'Abstract vector spaces, eigenvalues & diagonalization (MATH 223)' },
      ],
      prerequisites: ['van-calc-2', 'van-linear-algebra'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-m222-url',
          title: { fr: 'McGill Course Catalogue — Joint Major Physics & CS', en: 'McGill Course Catalogue — Physics & CS Major' },
          url: MCGILL_CAT_URL,
          provider: 'McGill University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-m222-3b1b',
          title: { fr: '3Blue1Brown — Vecteurs propres et valeurs propres (Chapitre 14)', en: '3Blue1Brown — Eigenvectors and Eigenvalues' },
          url: 'https://www.3blue1brown.com/lessons/eigenvalues',
          provider: '3Blue1Brown',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-math-240',
      code: 'MATH 240',
      title: {
        fr: 'Structures discrètes 1 (Logique, preuves et graphes)',
        en: 'Discrete Structures 1',
      },
      subtitle: {
        fr: 'McGill U1 — Le langage mathématique de l’informatique',
        en: 'McGill U1 — Mathematical Proofs, Number Theory & Graphs',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (3 cr.)', en: 'McGill — U1 (3 cr.)' },
      ageRange: '19–20',
      subject: 'math',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Logique propositionnelle, techniques de démonstration (récurrence, absurde), arithmétique modulaire (cryptographie RSA), dénombrement combinatoire, relations de récurrence et théorie des graphes (arbres, Euler, Hamilton).',
        en: 'Propositional logic, mathematical induction, modular arithmetic & RSA cryptography, combinatorics, recurrence relations, and graph theory.',
      },
      kidSpark: {
        fr: '« Comment prouver qu’une affirmation est vraie pour UNE INFINITÉ de nombres d’un seul coup ? Par récurrence mathématique, comme une file infinie de dominos ! »',
        en: '“How do you prove a statement holds for INFINITELY many numbers at once? Mathematical induction—knocking down an infinite row of dominoes!”',
      },
      keyConcepts: [
        { fr: 'Preuves par récurrence et principe des tiroirs', en: 'Mathematical induction & pigeonhole principle' },
        { fr: 'Arithmétique modulaire et cryptographie à clé publique (RSA)', en: 'Modular arithmetic & RSA cryptography' },
        { fr: 'Théorie des graphes et arbres couvrants', en: 'Graph theory, trees & planar graphs' },
      ],
      prerequisites: ['van-linear-algebra', 'van-prog-science'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-m240-url',
          title: { fr: 'McGill School of Computer Science — Undergraduate Programs', en: 'McGill School of Computer Science — Programs' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-m240-dmoj',
          title: { fr: 'MIT 6.042J — Mathematics for Computer Science (OpenCourseWare)', en: 'MIT 6.042J — Mathematics for Computer Science' },
          url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/',
          provider: 'MIT OCW',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-phys-251',
      code: 'PHYS 251',
      title: {
        fr: 'Mécanique classique 1 (Classical Mechanics 1)',
        en: 'Classical Mechanics 1',
      },
      subtitle: {
        fr: 'McGill U1 — Forces centrales, orbites de Kepler et référentiels tournants',
        en: 'McGill U1 — Orbital Mechanics, Non-Inertial Frames & Rigid Bodies',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (3 cr.)', en: 'McGill — U1 (3 cr.)' },
      ageRange: '19–20',
      subject: 'physics',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Oscillateurs amortis et forcés, mécanique orbitale sous force centrale (lois de Kepler démontrées !), force de Coriolis sur une Terre en rotation, tenseur d’inertie et introduction au principe de moindre action (Lagrangien).',
        en: 'Driven/damped oscillators, central-force orbital mechanics (deriving Kepler’s laws!), Coriolis forces in rotating frames, inertia tensors, and intro to Lagrangian mechanics.',
      },
      kidSpark: {
        fr: '« La force de Coriolis explique pourquoi tous les ouragans tournent en sens antihoraire dans l’hémisphère Nord ! »',
        en: '“Derive from scratch why planets sweep out ellipses—and why Coriolis forces spin northern hurricanes counterclockwise!”',
      },
      keyConcepts: [
        { fr: 'Potentiel effectif, orbites képlériennes et diffusion de Rutherford', en: 'Effective potential & Keplerian orbits' },
        { fr: 'Référentiels non inertiels (forces centrifuge et de Coriolis)', en: 'Rotating frames & Coriolis dynamics' },
        { fr: 'Corps rigides 3D et équations d’Euler', en: '3D rigid-body rotation & Euler’s equations' },
      ],
      prerequisites: ['van-mechanics', 'van-calc-2'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-p251-url',
          title: { fr: 'McGill Physics — Undergraduate Programs (Joint Major)', en: 'McGill Physics — Undergraduate Programs' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p251-verit-action',
          title: { fr: 'Veritasium — Le principe de moindre action (L’idée la plus profonde de la physique)', en: 'Veritasium — The Principle of Least Action' },
          url: 'https://www.youtube.com/@veritasium',
          provider: 'Veritasium',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-phys-241-257',
      code: 'PHYS 241, 257 & 258',
      title: {
        fr: 'Traitement du signal (Fourier) & Méthodes expérimentales 1–2',
        en: 'Signal Processing & Experimental Methods 1–2',
      },
      subtitle: {
        fr: 'McGill U1 — Séries/Transformées de Fourier, électronique et instrumentation',
        en: 'McGill U1 — Fourier Transforms, Op-Amps & Scientific Instrumentation',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (9 cr.)', en: 'McGill — U1 (9 cr.)' },
      ageRange: '19–20',
      subject: 'physics',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Cœur expérimental et numérique de McGill : amplificateurs opérationnels, filtres, transformées de Fourier continues et rapides (FFT), théorème d’échantillonnage de Nyquist-Shannon (PHYS 241) et laboratoires d’instrumentation Python (PHYS 257/258).',
        en: 'Fourier series, Fast Fourier Transform (FFT), Nyquist sampling, convolution, and analog/digital electronics (PHYS 241) paired with Python data-analysis and instrumentation labs (PHYS 257/258).',
      },
      kidSpark: {
        fr: '« La transformée de Fourier permet de décomposer n’importe quel accord de piano, onde radio ou image médicale IRM en ses fréquences pures ! »',
        en: '“The Fourier Transform unmixes any sound wave, radio signal, or MRI scan into pure sinusoidal frequencies—one of humanity’s greatest algorithms!”',
      },
      keyConcepts: [
        { fr: 'Transformée de Fourier, FFT, convolution et théorème de Nyquist (PHYS 241)', en: 'Fourier Transform, FFT, convolution & Nyquist sampling' },
        { fr: 'Électronique de laboratoire, oscilloscopes et amplis-op', en: 'Op-amps, filters & precision measurement electronics' },
        { fr: 'Ajustement statistique (χ²) et incertitudes en Python (PHYS 257/258)', en: 'Chi-squared curve fitting & error propagation in Python' },
      ],
      prerequisites: ['van-em', 'van-prog-science'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-p241-url',
          title: { fr: 'McGill Physics — PHYS 241 / 257 / 258 Requirements', en: 'McGill Physics — Program Requirements' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p241-3b1b-fourier',
          title: { fr: '3Blue1Brown — Mais qu’est-ce que la Transformée de Fourier ? (Visuel magique)', en: '3Blue1Brown — But what is the Fourier Transform? A visual introduction' },
          url: 'https://www.3blue1brown.com/lessons/fourier-transforms',
          provider: '3Blue1Brown',
          category: 'video',
          languageBadge: 'FR/EN',
        },
        {
          id: 'mcg-p241-jezzamon',
          title: { fr: 'Jez Swanson — Introduction interactive à la Transformée de Fourier (dessiner avec des épicycles !)', en: 'An Interactive Introduction to Fourier Transforms' },
          url: 'https://www.jezzamon.com/fourier/',
          provider: 'Jez Swanson (FR/EN)',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'mcg-phys-253-260',
      code: 'PHYS 253 & 260',
      title: {
        fr: 'Physique thermique, relativité restreinte et physique moderne',
        en: 'Thermal Physics & Modern Physics and Relativity',
      },
      subtitle: {
      fr: 'McGill U1–U2 — Entropie statistique et espace-temps de Minkowski',
      en: 'McGill U1–U2 — Statistical Entropy & Spacetime',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1/U2 (6 cr.)', en: 'McGill — U1/U2 (6 cr.)' },
      ageRange: '19–21',
      subject: 'physics',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Lois de la thermodynamique, moteurs thermiques, entropie statistique de Boltzmann (S = k ln Ω, PHYS 253), transformations de Lorentz, quadrivecteurs relativistes et origines de la physique quantique (PHYS 260).',
        en: 'Thermodynamic laws, engines, free energies, and Boltzmann statistical entropy (S = k ln Ω, PHYS 253) paired with Lorentz transformations, 4-vectors, relativistic dynamics, and quantum origins (PHYS 260).',
      },
      kidSpark: {
      fr: '« Pourquoi le temps s’écoule-t-il toujours du passé vers le futur alors que les lois microscopiques sont réversibles ? La réponse se cache dans l’entropie statistique ! »',
      en: '“Why does coffee cool down and time carry an arrow toward the future? Boltzmann’s statistical counting of microstates holds the key!”',
      },
      keyConcepts: [
        { fr: 'Entropie, potentiels thermodynamiques et distribution de Boltzmann (PHYS 253)', en: 'Entropy, free energy & Boltzmann statistics (PHYS 253)' },
        { fr: 'Espace-temps de Minkowski et quadrivecteurs énergie-impulsion (PHYS 260)', en: 'Minkowski spacetime & relativistic 4-vectors (PHYS 260)' },
      ],
      prerequisites: ['van-waves-modern', 'van-calc-2'],
      layout: { columnOrder: 2 },
      officialLinks: [
        {
          id: 'mcg-p253-url',
          title: { fr: 'McGill Physics — Undergraduate Course Calendar', en: 'McGill Physics — Undergraduate Courses' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p260-minutephysics',
          title: { fr: 'MinutePhysics — Série visuelle sur la Relativité restreinte (globe d’espace-temps !)', en: 'MinutePhysics — Special Relativity Visual Series' },
          url: 'https://www.youtube.com/@minutephysics',
          provider: 'MinutePhysics',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-comp-250',
      code: 'COMP 250',
      title: {
        fr: 'Introduction à l’informatique (Java, récursion, arbres & grand-O)',
        en: 'Introduction to Computer Science',
      },
      subtitle: {
        fr: 'McGill U1 — Fondations algorithmiques et orientées objet',
        en: 'McGill U1 — OOP, Recursion, Trees & Asymptotic Complexity',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (3 cr.)', en: 'McGill — U1 (3 cr.)' },
      ageRange: '19–20',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Conception orientée objet en Java, listes chaînées, piles, files, arbres binaires de recherche, tables de hachage, algorithmes de tri récursifs (MergeSort, QuickSort) et analyse asymptotique Big-O.',
        en: 'Object-oriented design in Java, linked lists, stacks, queues, binary search trees, hash tables, recursive divide-and-conquer sorting, and Big-O complexity analysis.',
      },
      kidSpark: {
        fr: '« Chercher un nom parmi 1 milliard de personnes triées par recherche dichotomique ne demande au maximum que… 30 comparaisons (log₂ 10⁹) ! »',
        en: '“Finding one name among a billion sorted records takes at most 30 binary-search steps—that’s the magic of O(log n)!”',
      },
      keyConcepts: [
        { fr: 'Listes chaînées, arbres binaires, tas (heaps) et tables de hachage', en: 'Linked lists, trees, heaps & hash tables' },
        { fr: 'Récursion et algorithmes « diviser pour régner »', en: 'Recursion & divide-and-conquer sorting' },
        { fr: 'Complexité temporelle et spatiale (notation O)', en: 'Time & space Big-O complexity' },
      ],
      prerequisites: ['van-prog-science'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-c250-url',
          title: { fr: 'McGill CS — COMP 250 Introduction to Computer Science', en: 'McGill CS — COMP 250' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-c250-visualgo',
          title: { fr: 'VisuAlgo — Visualiser tris, arbres et structures de données en direct', en: 'VisuAlgo — Animated Data Structures & Algorithms' },
          url: 'https://visualgo.net/en',
          provider: 'VisuAlgo (NUS)',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'mcg-comp-206',
      code: 'COMP 206',
      title: {
        fr: 'Systèmes logiciels (Unix/Linux, Bash, C, mémoire & Git)',
        en: 'Introduction to Software Systems',
      },
      subtitle: {
        fr: 'McGill U1 — Comprendre la machine sous le capot',
        en: 'McGill U1 — Linux Shell, C Pointers & Build Toolchains',
      },
      stage: 'uni_core',
      gradeLabel: { fr: 'McGill — U1 (3 cr.)', en: 'McGill — U1 (3 cr.)' },
      ageRange: '19–20',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Maîtriser l’environnement Unix/Linux, les scripts Bash, la programmation bas niveau en langage C (pointeurs, pile vs tas, allocation dynamique malloc/free), Makefiles, débogage GDB et gestion de versions Git.',
        en: 'Unix/Linux command line, Bash scripting, low-level C programming (pointers, stack vs. heap memory management), Makefiles, GDB debugging, and collaborative Git workflows.',
      },
      kidSpark: {
        fr: '« En langage C, plus rien n’est caché : tu manipules directement les adresses mémoire de la RAM comme un horloger ! »',
        en: '“In C on Linux, the training wheels come off: you talk directly to raw memory addresses, pointers, and OS processes!”',
      },
      keyConcepts: [
        { fr: 'Ligne de commande Unix/Linux, permissions et scripts Bash', en: 'Unix/Linux CLI, pipes & Bash scripting' },
        { fr: 'Programmation C, pointeurs et gestion mémoire (stack/heap)', en: 'C programming, pointers & dynamic memory' },
        { fr: 'Compilation (GCC, Make) et gestion de sources (Git)', en: 'Compilation toolchains & Git version control' },
      ],
      prerequisites: ['van-prog-science'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-c206-url',
          title: { fr: 'McGill CS — COMP 206 Software Systems', en: 'McGill CS — COMP 206' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-c206-missing',
          title: { fr: 'MIT — The Missing Semester of Your CS Education (Shell, Vim, Git, Debugging)', en: 'MIT — The Missing Semester of Your CS Education' },
          url: 'https://missing.csail.mit.edu/',
          provider: 'MIT CSAIL (FR/EN)',
          category: 'video',
          languageBadge: 'FR/EN',
        },
      ],
    },

    // --------------------- U2-U3 / 300 & 400-LEVEL ADVANCED ---------------------
    {
      id: 'mcg-math-314-315',
      code: 'MATH 314 & 315',
      title: {
        fr: 'Calcul vectoriel avancé & Équations différentielles ordinaires',
        en: 'Advanced Calculus & Ordinary Differential Equations',
      },
      subtitle: {
        fr: 'McGill U2 — Divergence, rotationnel, théorème de Stokes et EDO',
        en: 'McGill U2 — Div, Grad, Curl, Stokes’ Theorem & ODEs',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2 (6 cr.)', en: 'McGill — U2 (6 cr.)' },
      ageRange: '20–21',
      subject: 'math',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Analyse vectorielle complète (intégrales curvilignes et de surface, théorèmes de Green, Gauss et Stokes — langage des équations de Maxwell !) et résolution analytique d’EDO (séries entières, Frobenius, Laplace, systèmes linéaires).',
        en: 'Vector calculus (line/surface integrals, divergence, curl, Green’s, Gauss’s & Stokes’ theorems) paired with linear systems of ODEs, Laplace transforms, and Frobenius series solutions.',
      },
      kidSpark: {
        fr: '« Les théorèmes de Gauss et de Stokes relient ce qui tourbillonne à l’intérieur d’un volume à ce qui traverse sa frontière — la clé mathématique de l’électromagnétisme et des fluides ! »',
        en: '“Divergence and curl turn Maxwell’s four equations of light and electromagnetism into four breathtaking lines of vector poetry!”',
      },
      keyConcepts: [
        { fr: 'Gradient, divergence, rotationnel (∇·F, ∇×F) et théorème de Stokes (MATH 314)', en: 'Div, grad, curl & Stokes’ / Divergence theorems (MATH 314)' },
        { fr: 'Systèmes d’EDO, transformées de Laplace et solutions en séries (MATH 315)', en: 'Systems of ODEs, Laplace transforms & series solutions (MATH 315)' },
      ],
      prerequisites: ['mcg-math-222-223'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-m314-url',
          title: { fr: 'McGill Course Catalogue — MATH 314 & MATH 315', en: 'McGill Course Catalogue — MATH 314 & 315' },
          url: MCGILL_CAT_URL,
          provider: 'McGill University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-m314-3b1b-divcurl',
          title: { fr: '3Blue1Brown — Divergence et rotationnel : le langage des équations de Maxwell', en: '3Blue1Brown — Divergence and Curl: The Language of Maxwell’s Equations' },
          url: 'https://www.3blue1brown.com/lessons/div-curl',
          provider: '3Blue1Brown',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-math-323',
      code: 'MATH 323',
      title: {
        fr: 'Théorie des probabilités (Probability Theory)',
        en: 'Probability Theory',
      },
      subtitle: {
        fr: 'McGill U2 — Variables aléatoires multivariées et fonctions génératrices',
        en: 'McGill U2 — Multivariate Distributions & Limit Theorems',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2 (3 cr.)', en: 'McGill — U2 (3 cr.)' },
      ageRange: '20–21',
      subject: 'math',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Axiomes de Kolmogorov, variables aléatoires discrètes et continues, distributions conjointes et marginales, espérance conditionnelle, fonctions génératrices des moments, loi des grands nombres et théorème central limite.',
        en: 'Axiomatic probability, univariate & multivariate distributions, moment-generating functions, conditional expectation, Law of Large Numbers, and Central Limit Theorem.',
      },
      kidSpark: {
        fr: '« La même théorie mathématique gouverne le bruit quantique dans un détecteur de particules, la physique statistique et l’apprentissage automatique moderne ! »',
        en: '“One unified probability framework governs quantum measurement statistics, thermal fluctuations, and modern machine learning!”',
      },
      keyConcepts: [
        { fr: 'Distributions conjointes, transformations de variables (Jacobien)', en: 'Joint distributions & Jacobian transformations' },
        { fr: 'Fonctions génératrices des moments et théorèmes limites', en: 'Moment-generating functions & limit theorems' },
      ],
      prerequisites: ['mcg-math-222-223', 'van-prob-stats'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-m323-url',
          title: { fr: 'McGill Course Catalogue — MATH 323 Probability', en: 'McGill Course Catalogue — MATH 323' },
          url: MCGILL_CAT_URL,
          provider: 'McGill University',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-m323-stat110',
          title: { fr: 'Harvard Stat 110 (Joe Blitzstein) — Cours légendaire de probabilités', en: 'Harvard Stat 110 — Probability Lectures' },
          url: 'https://projects.iq.harvard.edu/stat110/home',
          provider: 'Harvard University',
          category: 'video',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-phys-350-339',
      code: 'PHYS 350 & 339',
      title: {
        fr: 'Électromagnétisme (Maxwell) & Laboratoire de physique générale',
        en: 'Electricity and Magnetism & Measurements Laboratory',
      },
      subtitle: {
        fr: 'McGill U2–U3 — Équations de Maxwell, potentiels et ondes EM',
        en: 'McGill U2–U3 — Maxwell’s Equations, Multipoles & Modern Lab',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2/U3 (6 cr.)', en: 'McGill — U2/U3 (6 cr.)' },
      ageRange: '20–22',
      subject: 'physics',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Équations de Laplace et de Poisson, développements multipolaires, diélectriques et matériaux magnétiques, électrodynamique complète de Maxwell, ondes électromagnétiques (Griffiths, PHYS 350) et expériences de précision (PHYS 339).',
        en: 'Laplace’s equation, boundary-value problems, multipole expansions, fields in matter, Maxwell’s electrodynamics, and electromagnetic wave propagation (PHYS 350) plus advanced measurement labs (PHYS 339).',
      },
      kidSpark: {
        fr: '« Quand James Clerk Maxwell a calculé la vitesse des ondes prédites par ses équations, il a trouvé 299 792 km/s — réalisant soudain qu’il venait de découvrir la nature de la lumière ! »',
        en: '“When Maxwell plugged lab constants into his wave equation and got 3 × 10⁸ m/s, he realized humanity had just uncovered what light is!”',
      },
      keyConcepts: [
        { fr: 'Équation de Laplace, séparation des variables et multipôles', en: 'Laplace’s equation & multipole expansions' },
        { fr: 'Équations de Maxwell dans le vide et la matière + vecteur de Poynting', en: 'Maxwell’s equations & EM wave propagation' },
        { fr: 'Expérimentation moderne et détection de signaux faibles (PHYS 339)', en: 'Precision physics instrumentation (PHYS 339)' },
      ],
      prerequisites: ['mcg-math-314-315', 'mcg-phys-241-257'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-p350-url',
          title: { fr: 'McGill Physics — PHYS 350 & PHYS 339', en: 'McGill Physics — PHYS 350 & PHYS 339' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p350-feynman',
          title: { fr: 'The Feynman Lectures on Physics — Volume II : Electromagnetism (Intégral en ligne)', en: 'The Feynman Lectures on Physics — Vol. II: Electromagnetism' },
          url: 'https://www.feynmanlectures.caltech.edu/II_toc.html',
          provider: 'Caltech',
          category: 'reference',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-phys-357',
      code: 'PHYS 357',
      title: {
        fr: 'Physique quantique 1 (Quantum Physics 1)',
        en: 'Quantum Physics 1',
      },
      subtitle: {
        fr: 'McGill U2–U3 — Équation de Schrödinger, espaces de Hilbert et spin',
        en: 'McGill U2–U3 — Schrödinger Equation, Hilbert Spaces & Spin',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2/U3 (3 cr.)', en: 'McGill — U2/U3 (3 cr.)' },
      ageRange: '20–22',
      subject: 'physics',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Formalisme bra-ket de Dirac, opérateurs hermitiens et principe d’incertitude de Heisenberg, oscillateur harmonique quantique (opérateurs d’échelle), effet tunnel, atome d’hydrogène 3D (harmoniques sphériques), moment cinétique et spin 1/2.',
        en: 'Dirac bra-ket formalism, Hermitian operators, Heisenberg uncertainty, quantum harmonic oscillator, tunneling, exact 3D hydrogen atom orbitals, angular momentum, and spin-1/2 systems.',
      },
      kidSpark: {
        fr: '« Résoudre l’équation de Schrödinger pour l’atome d’hydrogène fait surgir sous tes yeux toutes les orbitales s, p, d, f du tableau périodique ! »',
        en: '“Solving Schrödinger’s equation for hydrogen derives the entire periodic table’s s, p, d, f orbitals from pure mathematics!”',
      },
      keyConcepts: [
        { fr: 'Espace de Hilbert, notation de Dirac ⟨ψ|φ⟩ et commutateurs [x, p] = iℏ', en: 'Hilbert space, Dirac notation & commutators' },
        { fr: 'Effet tunnel et oscillateur harmonique quantique', en: 'Quantum tunneling & ladder operators' },
        { fr: 'Atome d’hydrogène 3D, harmoniques sphériques et matrices de Pauli (spin)', en: '3D Hydrogen atom & Pauli spin matrices' },
      ],
      prerequisites: ['mcg-phys-251', 'mcg-phys-253-260', 'mcg-math-314-315'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-p357-url',
          title: { fr: 'McGill Physics — PHYS 357 Quantum Physics 1', en: 'McGill Physics — PHYS 357' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p357-falstad-qm',
          title: { fr: 'Paul Falstad — Visualiseur interactif d’orbitales 3D de l’atome d’hydrogène et de fonctions d’onde', en: 'Paul Falstad — 3D Hydrogen Orbitals & 1D Quantum Wave Applets' },
          url: 'https://www.falstad.com/qmatom/',
          provider: 'Paul Falstad',
          category: 'interactive',
          languageBadge: 'EN',
        },
        {
          id: 'mcg-p357-phet-qm',
          title: { fr: 'PhET — Interférence d’ondes quantiques et effet tunnel', en: 'PhET — Quantum Wave Interference & Tunneling' },
          url: 'https://phet.colorado.edu/en/simulations/quantum-wave-interference',
          provider: 'PhET Colorado',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-comp-251',
      code: 'COMP 251',
      title: {
        fr: 'Algorithmes et structures de données (Algorithms & Data Structures)',
        en: 'Algorithms and Data Structures',
      },
      subtitle: {
        fr: 'McGill U2 — Graphes, programmation dynamique et flots réseaux',
        en: 'McGill U2 — Graph Algorithms, Dynamic Programming & Network Flow',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2 (3 cr.)', en: 'McGill — U2 (3 cr.)' },
      ageRange: '20–21',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Conception et preuves d’exactitude d’algorithmes : parcours de graphes (BFS/DFS, tri topologique), plus courts chemins (Dijkstra, Bellman-Ford), arbres couvrants minimaux (Kruskal, Prim), algorithmes gloutons, programmation dynamique et flots maximaux (Ford-Fulkerson).',
        en: 'Algorithmic design and correctness proofs: BFS/DFS, Dijkstra & Bellman-Ford shortest paths, Kruskal/Prim MSTs, greedy strategies, dynamic programming, and Ford-Fulkerson network flows.',
      },
      kidSpark: {
        fr: '« De Google Maps jusqu’à l’alignement de séquences d’ADN, Dijkstra et la programmation dynamique font tourner le monde moderne en millisecondes ! »',
        en: '“From GPS routing across continents to aligning DNA sequences, Dijkstra and dynamic programming turn exponential searches into milliseconds!”',
      },
      keyConcepts: [
        { fr: 'Algorithmes de graphes (Dijkstra, Bellman-Ford, Kruskal, Union-Find)', en: 'Graph algorithms (Dijkstra, MSTs, Union-Find)' },
        { fr: 'Programmation dynamique et mémoïsation', en: 'Dynamic programming & optimal substructure' },
        { fr: 'Réseaux de transport et théorème flot-max / coupe-min', en: 'Max-flow / min-cut theorem' },
      ],
      prerequisites: ['mcg-comp-250', 'mcg-math-240'],
      layout: { columnOrder: 0 },
      officialLinks: [
        {
          id: 'mcg-c251-url',
          title: { fr: 'McGill CS — COMP 251 Algorithms and Data Structures', en: 'McGill CS — COMP 251' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-c251-redblob',
          title: { fr: 'Red Blob Games — Guides visuels interactifs sur Dijkstra et A* (Pathfinding)', en: 'Red Blob Games — Interactive A* & Dijkstra Pathfinding Guide' },
          url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html',
          provider: 'Amit Patel (Red Blob Games)',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'mcg-comp-302',
      code: 'COMP 302',
      title: {
        fr: 'Langages et paradigmes de programmation (OCaml & Fonctionnel)',
        en: 'Programming Languages and Paradigms',
      },
      subtitle: {
        fr: 'McGill U2 — Programmation fonctionnelle, inférence de types et interpréteurs',
        en: 'McGill U2 — Functional Programming, Type Systems & Interpreters',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2 (3 cr.)', en: 'McGill — U2 (3 cr.)' },
      ageRange: '20–21',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Cours signature de McGill en OCaml : fonctions d’ordre supérieur, types algébriques et filtrage par motif, récursion terminale, continuations, évaluation paresseuse, inférence de types Hindley-Milner et écriture d’un mini-interpréteur.',
        en: 'Signature McGill course in OCaml: algebraic data types, pattern matching, higher-order functions, continuations, lazy streams, Hindley-Milner type inference, and building your own language interpreter.',
      },
      kidSpark: {
        fr: '« Écrire son propre langage de programmation et son vérificateur de types en quelques centaines de lignes d’OCaml change à jamais la façon de penser le code ! »',
        en: '“Writing your own programming language interpreter and type-checker in OCaml permanently upgrades how you think about software!”',
      },
      keyConcepts: [
        { fr: 'Types algébriques, immutabilité et filtrage par motif (OCaml)', en: 'Algebraic data types & pattern matching in OCaml' },
        { fr: 'Fermetures (closures), continuations et flux infinis paresseux', en: 'Closures, continuations & lazy infinite streams' },
        { fr: 'Sémantique opérationnelle et inférence de types', en: 'Operational semantics & type inference' },
      ],
      prerequisites: ['mcg-comp-250'],
      layout: { columnOrder: 1 },
      officialLinks: [
        {
          id: 'mcg-c302-url',
          title: { fr: 'McGill CS — COMP 302 Programming Languages & Paradigms', en: 'McGill CS — COMP 302' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-c302-ocaml',
          title: { fr: 'OCaml Playground — Tester OCaml directement dans le navigateur + Exercices', en: 'OCaml Playground & Interactive Exercises' },
          url: 'https://ocaml.org/play',
          provider: 'OCaml.org',
          category: 'interactive',
          languageBadge: 'FR/EN',
        },
      ],
    },
    {
      id: 'mcg-comp-350-360',
      code: 'COMP 350 / COMP 360',
      title: {
        fr: 'Calcul numérique scientifique & Conception d’algorithmes (NP-complétude)',
        en: 'Numerical Computing & Algorithm Design',
      },
      subtitle: {
        fr: 'McGill U2–U3 — Précision flottante IEEE-754, matrices et limites du calcul',
        en: 'McGill U2–U3 — Floating-Point Numerics, SVD & NP-Completeness',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U2/U3 (3–6 cr.)', en: 'McGill — U2/U3 (3–6 cr.)' },
      ageRange: '20–22',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Arithmétique virgule flottante IEEE-754, conditionnement matriciel (LU, QR, SVD), interpolation spline, quadrature et intégration numérique d’EDO (Runge-Kutta, COMP 350) ou programmation linéaire, algorithmes d’approximation et NP-complétude (COMP 360).',
        en: 'IEEE-754 floating-point error analysis, matrix decompositions (LU, QR, SVD), splines, and Runge-Kutta ODE solvers (COMP 350) alongside linear programming, randomized algorithms, and P vs. NP reductions (COMP 360).',
      },
      kidSpark: {
        fr: '« Pourquoi 0.1 + 0.2 ne vaut pas exactement 0.3 dans un ordinateur — et comment empêcher une simulation spatiale de dériver à cause des erreurs d’arrondi ? »',
        en: '“Why does 0.1 + 0.2 equal 0.30000000000000004 in binary floating point—and how do numerical analysts keep spacecraft trajectories accurate?”',
      },
      keyConcepts: [
        { fr: 'Représentation IEEE-754, factorisations LU/QR/SVD et Runge-Kutta (COMP 350)', en: 'IEEE-754 floats, LU/QR/SVD & Runge-Kutta solvers (COMP 350)' },
        { fr: 'Réductions polynomiales, NP-complétude et algorithmes d’approximation (COMP 360)', en: 'Polynomial reductions, P vs. NP & approximation (COMP 360)' },
      ],
      prerequisites: ['mcg-comp-251', 'mcg-math-222-223'],
      layout: { columnOrder: 2 },
      officialLinks: [
        {
          id: 'mcg-c350-url',
          title: { fr: 'McGill CS — COMP 350 / COMP 360', en: 'McGill CS — COMP 350 / COMP 360' },
          url: MCGILL_CS_URL,
          provider: 'McGill CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-c350-float',
          title: { fr: 'Bartosz Ciechanowski — Les nombres à virgule flottante expliqués visuellement bit par bit', en: 'Bartosz Ciechanowski — Floating Point Visually Explained' },
          url: 'https://ciechanow.ski/exposing-floating-point/',
          provider: 'Bartosz Ciechanowski',
          category: 'interactive',
          languageBadge: 'EN',
        },
      ],
    },
    {
      id: 'mcg-phys-489',
      code: 'PHYS 489',
      title: {
        fr: 'Projet spécial conjoint Physique & Informatique (Capstone B.Sc.)',
        en: 'Special Project — Joint Physics & Computer Science Capstone',
      },
      subtitle: {
        fr: 'McGill U3 — Couronnement du parcours de Papa !',
        en: 'McGill U3 — Interdisciplinary Research Capstone (Dad’s Degree!)',
      },
      stage: 'uni_advanced',
      gradeLabel: { fr: 'McGill — U3 Capstone (3 cr.)', en: 'McGill — U3 Capstone (3 cr.)' },
      ageRange: '21–22',
      subject: 'cs',
      pathways: ['uni_mcgill_phys_cs'],
      moduleId: 'mcgill_phys_cs',
      description: {
        fr: 'Projet de recherche de dernière année co-supervisé par le Département de physique et l’École d’informatique de McGill : simulation quantique, apprentissage automatique pour la physique des particules/astrophysique, calcul haute performance ou instrumentation.',
        en: 'Final-year research project co-supervised across McGill’s Department of Physics and School of Computer Science: quantum simulation, ML in astrophysics/condensed matter, scientific HPC, or computational physics.',
      },
      kidSpark: {
        fr: '« Le sommet de l’arbre McGill : combiner physique quantique, mathématiques et informatique pour explorer un problème de recherche inédit ! »',
        en: '“The summit of the McGill Physics & CS constellation: fusing physics, math, and algorithms to tackle an original research frontier!”',
      },
      keyConcepts: [
        { fr: 'Recherche originale co-supervisée Physique + Informatique', en: 'Co-supervised Physics + CS research project' },
        { fr: 'Calcul haute performance, IA scientifique ou informatique quantique', en: 'Scientific HPC, physics-informed ML or quantum computing' },
      ],
      prerequisites: ['mcg-phys-357', 'mcg-phys-350-339', 'mcg-comp-350-360', 'mcg-comp-302'],
      layout: { columnOrder: 3 },
      officialLinks: [
        {
          id: 'mcg-p489-url',
          title: { fr: 'McGill Course Catalogue — PHYS 489 Special Project', en: 'McGill Course Catalogue — PHYS 489 Special Project' },
          url: MCGILL_PHYS_URL,
          provider: 'McGill Physics & CS',
          category: 'official_portal',
          languageBadge: 'EN',
        },
      ],
      enrichmentLinks: [
        {
          id: 'mcg-p489-qiskit',
          title: { fr: 'IBM Quantum Learning — Explorer l’informatique quantique à la croisée de PHYS 357 et COMP', en: 'IBM Quantum Learning — Quantum Computing Courses & Composer' },
          url: 'https://learning.quantum.ibm.com/',
          provider: 'IBM Quantum',
          category: 'interactive',
          languageBadge: 'EN',
        },
        {
          id: 'mcg-p489-3b1b-nn',
          title: { fr: '3Blue1Brown — Réseaux de neurones et apprentissage profond (visuel)', en: '3Blue1Brown — Neural Networks & Deep Learning' },
          url: 'https://www.3blue1brown.com/topics/neural-networks',
          provider: '3Blue1Brown',
          category: 'video',
          languageBadge: 'FR/EN',
        },
      ],
    },
  ],
};
