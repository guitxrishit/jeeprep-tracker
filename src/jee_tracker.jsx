import React, { useState, useEffect, useMemo } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  LayoutDashboard,
  BookOpenCheck,
  BookMarked,
  Flame,
  Timer,
  Calendar,
  Atom,
  FlaskConical,
  Sigma,
  Clock,
  Target,
  TrendingUp,
  Settings,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  BarChart3,
  Trash2,
  Trophy,
  AlertTriangle,
  Moon,
  X,
  RotateCw,
  Eye,
  Zap,
  Play,
  Pause,
  Upload,
  Pencil,
  Check,
  Loader,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

// ---------- JEE 2026 Syllabus (from user's PDF) ----------
// Each chapter has a name and a "topics" array: the subtopics from the official PDF.
const SYLLABUS = {
  Physics: [
    {
      name: "Units and Measurements",
      topics: [
        "Units of measurement, System of units, SI Units",
        "Fundamental and derived units, least count, significant figures",
        "Errors in measurements",
        "Dimensions of physical quantities, dimensional analysis and its applications",
      ],
    },
    {
      name: "Kinematics",
      topics: [
        "Frame of reference, motion in a straight line",
        "Speed and velocity, uniform and non-uniform motion",
        "Average speed and instantaneous velocity, uniformly accelerated motion",
        "Velocity-time, position-time graphs; relative velocity",
        "Motion in a plane, projectile motion, uniform circular motion",
      ],
    },
    {
      name: "Laws of Motion",
      topics: [
        "Force and inertia, Newton's three laws of motion, momentum, impulse",
        "Law of conservation of linear momentum and its applications",
        "Equilibrium of concurrent forces",
        "Static, kinetic and rolling friction",
        "Dynamics of uniform circular motion; vehicle on level and banked roads",
      ],
    },
    {
      name: "Work, Energy and Power",
      topics: [
        "Work done by a constant and variable force",
        "Kinetic and potential energies, work-energy theorem, power",
        "Potential energy of a spring, conservation of mechanical energy",
        "Conservative and non-conservative forces, motion in a vertical circle",
        "Elastic and inelastic collisions in one and two dimensions",
      ],
    },
    {
      name: "Rotational Motion",
      topics: [
        "Centre of mass of two-particle system and of a rigid body",
        "Moment of a force, torque, angular momentum and conservation",
        "Moment of inertia, radius of gyration, standard MIs",
        "Parallel and perpendicular axes theorems",
        "Equilibrium of rigid bodies, rotational equations of motion",
      ],
    },
    {
      name: "Gravitation",
      topics: [
        "Universal law of gravitation",
        "Acceleration due to gravity; variation with altitude and depth",
        "Kepler's laws of planetary motion",
        "Gravitational potential energy and gravitational potential",
        "Escape velocity, orbital velocity, time period and energy of a satellite",
      ],
    },
    {
      name: "Properties of Solids and Liquids",
      topics: [
        "Elastic behaviour, Hooke's law, Young's/bulk/rigidity moduli",
        "Pressure, Pascal's law, viscosity, Stokes' law, terminal velocity",
        "Streamline and turbulent flow, Bernoulli's principle",
        "Surface energy and surface tension, capillary rise",
        "Heat, thermal expansion, specific heat, calorimetry, latent heat",
        "Heat transfer: conduction, convection, radiation",
      ],
    },
    {
      name: "Thermodynamics",
      topics: [
        "Thermal equilibrium, zeroth law, concept of temperature",
        "Heat, work, internal energy; first law of thermodynamics",
        "Isothermal and adiabatic processes",
        "Second law of thermodynamics: reversible and irreversible processes",
      ],
    },
    {
      name: "Kinetic Theory of Gases",
      topics: [
        "Equation of state of a perfect gas, work done in compressing a gas",
        "Assumptions of kinetic theory; pressure and kinetic interpretation of temperature",
        "RMS speed of gas molecules, degrees of freedom",
        "Law of equipartition of energy, specific heats of gases",
        "Mean free path, Avogadro's number",
      ],
    },
    {
      name: "Oscillations and Waves",
      topics: [
        "Periodic motion, SHM and its equation, phase",
        "Oscillations of a spring; energy in SHM",
        "Simple pendulum — derivation of time period",
        "Longitudinal and transverse waves, speed, superposition, reflection",
        "Standing waves in strings and organ pipes; harmonics and beats",
      ],
    },
    {
      name: "Electrostatics",
      topics: [
        "Electric charges, conservation, Coulomb's law, superposition",
        "Electric field, field lines, dipole, torque on a dipole",
        "Electric flux, Gauss's law and applications",
        "Electric potential, equipotential surfaces, PE of charges and dipoles",
        "Conductors, dielectrics, capacitors, capacitance with/without dielectric, energy stored",
      ],
    },
    {
      name: "Current Electricity",
      topics: [
        "Drift velocity, mobility, Ohm's law; I–V of ohmic and non-ohmic conductors",
        "Electrical energy, power, resistivity, conductivity, temperature dependence",
        "Series and parallel resistors; internal resistance, emf, cells in series/parallel",
        "Kirchhoff's laws, Wheatstone bridge, metre bridge",
      ],
    },
    {
      name: "Magnetic Effects of Current and Magnetism",
      topics: [
        "Biot–Savart law; field of a circular loop",
        "Ampere's law; field of a long wire and a solenoid",
        "Force on moving charge; force on a current-carrying conductor; force between parallel wires",
        "Torque on a current loop; moving-coil galvanometer, ammeter and voltmeter",
        "Current loop as magnetic dipole; bar magnet; para-, dia- and ferromagnetic substances",
      ],
    },
    {
      name: "Electromagnetic Induction and Alternating Currents",
      topics: [
        "Faraday's and Lenz's laws, eddy currents",
        "Self and mutual inductance",
        "Alternating currents: peak and RMS, reactance, impedance",
        "LCR series circuit, resonance, power in AC, wattless current",
        "AC generator and transformer",
      ],
    },
    {
      name: "Electromagnetic Waves",
      topics: [
        "Displacement current; EM waves and their characteristics",
        "Transverse nature of EM waves",
        "EM spectrum: radio, microwave, IR, visible, UV, X-ray, gamma",
        "Applications of EM waves",
      ],
    },
    {
      name: "Optics",
      topics: [
        "Reflection, spherical mirrors, mirror formula",
        "Refraction at plane and spherical surfaces, lens formula, lensmaker's formula",
        "Total internal reflection, magnification, power of a lens",
        "Refraction through a prism; microscope and telescope",
        "Wave optics: Huygens' principle, Young's double slit, fringe width",
        "Diffraction at single slit; polarization and Brewster's law",
      ],
    },
    {
      name: "Dual Nature of Matter and Radiation",
      topics: [
        "Photoelectric effect, Hertz and Lenard observations",
        "Einstein's photoelectric equation, particle nature of light",
        "Matter waves, de Broglie relation",
      ],
    },
    {
      name: "Atoms and Nuclei",
      topics: [
        "Alpha-particle scattering, Rutherford's model",
        "Bohr model, energy levels, hydrogen spectrum",
        "Composition and size of nucleus, mass defect, binding energy",
        "Nuclear fission and fusion",
      ],
    },
    {
      name: "Electronic Devices",
      topics: [
        "Semiconductors, p-n junction diode: I–V in forward/reverse bias",
        "Diode as rectifier; LED, photodiode, solar cell, Zener diode",
        "Zener diode as voltage regulator",
        "Logic gates: OR, AND, NOT, NAND, NOR",
      ],
    },
    {
      name: "Experimental Skills",
      topics: [
        "Vernier calipers and screw gauge",
        "Simple pendulum energy dissipation",
        "Young's modulus of a metallic wire",
        "Surface tension by capillary rise; coefficient of viscosity",
        "Speed of sound by resonance tube; specific heat capacity",
        "Resistivity via metre bridge; resistance via Ohm's law; galvanometer figure of merit",
        "Focal length of mirrors and convex lens; prism i–d curve",
        "Refractive index via travelling microscope",
        "Characteristic curves of p-n and Zener diode",
      ],
    },
  ],
  Chemistry: [
    {
      name: "Some Basic Concepts in Chemistry",
      topics: [
        "Matter and its nature, Dalton's atomic theory",
        "Atom, molecule, element, compound; laws of chemical combination",
        "Atomic and molecular masses, mole concept, molar mass",
        "Percentage composition, empirical and molecular formulae",
        "Chemical equations and stoichiometry",
      ],
    },
    {
      name: "Atomic Structure",
      topics: [
        "EM radiation, photoelectric effect, hydrogen spectrum",
        "Bohr model: postulates, energy and radii; limitations",
        "Dual nature of matter, de Broglie relation, Heisenberg uncertainty",
        "Quantum mechanical model, atomic orbitals, ψ and ψ² for 1s/2s",
        "Quantum numbers; shapes of s, p, d orbitals; electron spin",
        "Aufbau, Pauli, Hund; electronic configurations; extra stability of half/fully filled orbitals",
      ],
    },
    {
      name: "Chemical Bonding and Molecular Structure",
      topics: [
        "Kossel–Lewis approach; ionic and covalent bonds; lattice enthalpy",
        "Electronegativity, Fajans' rules, dipole moment, VSEPR",
        "Valence bond theory; hybridization s, p, d; resonance",
        "Molecular orbital theory; bonding/antibonding; MO configs of homonuclear diatomics",
        "Bond order, bond length, bond energy",
        "Metallic bonding and hydrogen bonding",
      ],
    },
    {
      name: "Chemical Thermodynamics",
      topics: [
        "System and surroundings, state functions, types of processes",
        "First law: work, heat, internal energy, enthalpy, heat capacity",
        "Hess's law; enthalpies of bond dissociation, combustion, formation, etc.",
        "Second law: spontaneity, ΔS_universe, ΔG as criterion",
        "ΔG° and equilibrium constant",
      ],
    },
    {
      name: "Solutions",
      topics: [
        "Concentration: molality, molarity, mole fraction, percentage",
        "Raoult's law; ideal and non-ideal solutions; vapour pressure plots",
        "Colligative properties: RLVP, ΔT_f, ΔT_b, osmotic pressure",
        "Molar mass determination; abnormal molar mass; van't Hoff factor",
      ],
    },
    {
      name: "Equilibrium",
      topics: [
        "Dynamic equilibrium; physical equilibria, Henry's law",
        "Law of chemical equilibrium, K_p and K_c, significance of ΔG, ΔG°",
        "Factors affecting equilibrium, Le Chatelier's principle",
        "Acids and bases (Arrhenius, Brønsted–Lowry, Lewis); ionization constants",
        "Ionization of water, pH, common ion effect, hydrolysis",
        "Solubility product, buffer solutions",
      ],
    },
    {
      name: "Redox Reactions and Electrochemistry",
      topics: [
        "Oxidation/reduction, oxidation numbers, balancing redox",
        "Electrolytic and metallic conduction, molar conductivity, Kohlrausch",
        "Galvanic cells, electrode potentials, Nernst equation",
        "Cell potential and Gibbs energy; dry cell, lead accumulator, fuel cells",
      ],
    },
    {
      name: "Chemical Kinetics",
      topics: [
        "Rate of reaction; factors affecting rate",
        "Order and molecularity; rate law and rate constant",
        "Zero and first order: integrated rate laws, half-life",
        "Effect of temperature, Arrhenius theory, activation energy",
        "Collision theory of bimolecular gaseous reactions",
      ],
    },
    {
      name: "Classification of Elements and Periodicity",
      topics: [
        "Modern periodic law and present form of periodic table",
        "s, p, d, f block elements",
        "Trends: atomic and ionic radii, IE, electron gain enthalpy",
        "Valence, oxidation states, chemical reactivity",
      ],
    },
    {
      name: "p-Block Elements",
      topics: [
        "Groups 13–18: electronic configuration and general trends",
        "Variation across periods and down groups",
        "Unique behaviour of the first element in each group",
      ],
    },
    {
      name: "d- and f-Block Elements",
      topics: [
        "Transition elements: electronic configuration, occurrence, general trends",
        "Physical properties, IE, oxidation states, atomic radii, colour",
        "Catalytic behaviour, magnetic properties, complex formation, alloys",
        "Preparation, properties and uses of K₂Cr₂O₇ and KMnO₄",
        "Lanthanoids: configuration, oxidation states, lanthanoid contraction",
        "Actinoids: configuration and oxidation states",
      ],
    },
    {
      name: "Coordination Compounds",
      topics: [
        "Werner's theory, ligands, coordination number, denticity, chelation",
        "IUPAC nomenclature of mononuclear coordination compounds",
        "Isomerism in coordination compounds",
        "Bonding: VB approach and basics of CFT; colour and magnetic properties",
        "Importance in qualitative analysis, metallurgy, biological systems",
      ],
    },
    {
      name: "Purification and Characterisation of Organic Compounds",
      topics: [
        "Purification: crystallization, sublimation, distillation, extraction, chromatography",
        "Qualitative analysis: detection of N, S, P, halogens",
        "Quantitative analysis: estimation of C, H, N, halogens, S, P",
        "Empirical and molecular formulae; numerical problems",
      ],
    },
    {
      name: "Basic Principles of Organic Chemistry",
      topics: [
        "Tetravalency of carbon; shapes of simple molecules; s-p hybridization",
        "Classification by functional group; homologous series",
        "Isomerism: structural and stereoisomerism",
        "Nomenclature (trivial and IUPAC)",
        "Bond fission: homolytic and heterolytic; free radicals, carbocations, carbanions",
        "Electrophiles and nucleophiles; inductive, electromeric, resonance, hyperconjugation",
        "Types of reactions: substitution, addition, elimination, rearrangement",
      ],
    },
    {
      name: "Hydrocarbons",
      topics: [
        "Alkanes: conformations (Sawhorse, Newman), halogenation mechanism",
        "Alkenes: geometrical isomerism, electrophilic addition (Markovnikov & peroxide), ozonolysis, polymerization",
        "Alkynes: acidic character, addition reactions, polymerization",
        "Aromatic hydrocarbons: benzene structure, aromaticity, electrophilic substitution",
        "Halogenation, nitration, Friedel–Crafts alkylation and acylation",
        "Directive influence in mono-substituted benzene",
      ],
    },
    {
      name: "Organic Compounds Containing Halogens",
      topics: [
        "General methods of preparation, properties and reactions",
        "Nature of C–X bond; mechanisms of substitution reactions",
        "Uses and environmental effects of chloroform, iodoform, freons, DDT",
      ],
    },
    {
      name: "Organic Compounds Containing Oxygen",
      topics: [
        "Alcohols: 1°/2°/3° identification; mechanism of dehydration",
        "Phenols: acidic nature, electrophilic substitution, Reimer–Tiemann",
        "Ethers: structure",
        "Aldehydes and ketones: nucleophilic addition, HCN/NH₃/derivatives, Grignard",
        "Oxidation and reduction (Wolff–Kishner, Clemmensen), α-H acidity",
        "Aldol, Cannizzaro, haloform; tests to distinguish aldehydes and ketones",
        "Carboxylic acids: acidic strength and factors affecting it",
      ],
    },
    {
      name: "Organic Compounds Containing Nitrogen",
      topics: [
        "Amines: nomenclature, classification, structure, basic character",
        "Identification of 1°, 2°, 3° amines",
        "Diazonium salts: importance in synthetic organic chemistry",
      ],
    },
    {
      name: "Biomolecules",
      topics: [
        "Carbohydrates: classification, aldoses/ketoses, mono- and oligosaccharides",
        "Proteins: α-amino acids, peptide bond, structure levels, denaturation, enzymes",
        "Vitamins: classification and functions",
        "Nucleic acids: DNA and RNA composition, biological functions",
        "Hormones (general introduction)",
      ],
    },
    {
      name: "Principles Related to Practical Chemistry",
      topics: [
        "Detection of N, S, halogens; functional group tests",
        "Preparation of Mohr's salt, potash alum, acetanilide, iodoform, etc.",
        "Titrations: acid-base, KMnO₄ vs oxalic acid and Mohr's salt",
        "Qualitative salt analysis: common cations and anions",
        "Enthalpy of solution (CuSO₄); enthalpy of neutralization",
        "Lyophilic and lyophobic sols; kinetics of I⁻ + H₂O₂ reaction",
      ],
    },
  ],
  Math: [
    {
      name: "Sets, Relations and Functions",
      topics: [
        "Sets and their representation",
        "Union, intersection, complement; algebraic properties; power set",
        "Relations and types; equivalence relations",
        "Functions: one-one, into, onto; composition of functions",
      ],
    },
    {
      name: "Complex Numbers and Quadratic Equations",
      topics: [
        "Complex numbers as ordered pairs; a + ib form; Argand plane",
        "Algebra of complex numbers; modulus and argument",
        "Quadratic equations in real and complex systems",
        "Relation between roots and coefficients; nature of roots; forming quadratics",
      ],
    },
    {
      name: "Matrices and Determinants",
      topics: [
        "Algebra and types of matrices",
        "Determinants of order 2 and 3; area of triangles",
        "Adjoint and inverse of a square matrix",
        "Consistency and solution of linear equations via matrices",
      ],
    },
    {
      name: "Permutations and Combinations",
      topics: [
        "Fundamental principle of counting",
        "Permutations and combinations; meaning of P(n, r) and C(n, r)",
        "Simple applications",
      ],
    },
    {
      name: "Binomial Theorem",
      topics: [
        "Binomial theorem for positive integral index",
        "General term and middle term",
        "Simple applications",
      ],
    },
    {
      name: "Sequence and Series",
      topics: [
        "Arithmetic and geometric progressions",
        "Insertion of arithmetic and geometric means",
        "Relation between AM and GM",
      ],
    },
    {
      name: "Limit, Continuity and Differentiability",
      topics: [
        "Real-valued functions; polynomial, rational, trig, log, exp, inverse",
        "Graphs of simple functions; limits, continuity, differentiability",
        "Differentiation of sum, difference, product, quotient",
        "Derivatives of trig, inverse trig, log, exp, composite, implicit functions",
        "Second-order derivatives",
        "Applications: rate of change, monotonicity, maxima and minima",
      ],
    },
    {
      name: "Integral Calculus",
      topics: [
        "Integral as anti-derivative; fundamental integrals",
        "Integration by substitution, by parts, by partial fractions",
        "Integration using trigonometric identities",
        "Standard integrals of rational and irrational types",
        "Fundamental theorem of calculus; properties of definite integrals",
        "Areas bounded by simple curves in standard forms",
      ],
    },
    {
      name: "Differential Equations",
      topics: [
        "Ordinary differential equations: order and degree",
        "Solution by separation of variables",
        "Homogeneous and linear DE of the form dy/dx + p(x)y = q(x)",
      ],
    },
    {
      name: "Co-ordinate Geometry",
      topics: [
        "Cartesian coordinates; distance and section formulas; locus",
        "Slope; parallel and perpendicular lines; intercepts",
        "Straight line: various forms; intersection, angles, concurrence; distance from a point",
        "Centroid, orthocentre, circumcentre of a triangle",
        "Circle: standard and general forms, radius, centre",
        "Conic sections: parabola, ellipse, hyperbola in standard forms",
      ],
    },
    {
      name: "Three Dimensional Geometry",
      topics: [
        "Coordinates in space; distance between two points; section formula",
        "Direction ratios and direction cosines; angle between intersecting lines",
        "Equation of a line; skew lines and shortest distance",
      ],
    },
    {
      name: "Vector Algebra",
      topics: [
        "Vectors and scalars; addition of vectors",
        "Components in 2D and 3D",
        "Scalar and vector products",
      ],
    },
    {
      name: "Statistics and Probability",
      topics: [
        "Measures of dispersion",
        "Mean, median, mode of grouped and ungrouped data",
        "Standard deviation, variance and mean deviation",
        "Probability of an event; addition and multiplication theorems",
        "Bayes' theorem; probability distribution of a random variable",
      ],
    },
    {
      name: "Trigonometry",
      topics: [
        "Trigonometric identities and functions",
        "Inverse trigonometric functions and their properties",
      ],
    },
  ],
};

// Convenience: array of chapter names per subject (used throughout the rest of the app)
const CHAPTER_NAMES = Object.fromEntries(
  Object.entries(SYLLABUS).map(([subject, chapters]) => [
    subject,
    chapters.map((c) => c.name),
  ])
);

// ---------- Subject metadata ----------
const SUBJECT_META = {
  Physics: {
    icon: Atom,
    accent: "#e8a87c", // warm peach
    accentSoft: "rgba(232, 168, 124, 0.12)",
  },
  Chemistry: {
    icon: FlaskConical,
    accent: "#a8c686", // sage green
    accentSoft: "rgba(168, 198, 134, 0.12)",
  },
  Math: {
    icon: Sigma,
    accent: "#c6a0dc", // lavender
    accentSoft: "rgba(198, 160, 220, 0.12)",
  },
};

// ---------- Spaced Repetition ----------
// Chapters with any progress (done or confidence > 0) that haven't been
// touched in REVISION_THRESHOLD_DAYS get flagged as 'Needs Revision'.
const REVISION_THRESHOLD_DAYS = 15;

// ---------- Formula DB ----------
// The three most important formulas/results per chapter for quick revision.
// Chapters not listed here will show "Formula pack coming soon."
const FORMULAS = {
  // ===== Physics =====
  "Kinematics": [
    { name: "Velocity", expr: "v = u + at" },
    { name: "Displacement", expr: "s = ut + ½at²" },
    { name: "v–u relation", expr: "v² = u² + 2as" },
  ],
  "Laws of Motion": [
    { name: "Newton's 2nd law", expr: "F = ma = dp/dt" },
    { name: "Friction (limit)", expr: "fₛ ≤ μₛN,  f_k = μ_kN" },
    { name: "Banked road", expr: "v² = rg·tan θ" },
  ],
  "Work, Energy and Power": [
    { name: "Work–energy theorem", expr: "W_net = ΔKE = ½m(v² − u²)" },
    { name: "Spring PE", expr: "U = ½kx²" },
    { name: "Power", expr: "P = F·v = dW/dt" },
  ],
  "Rotational Motion": [
    { name: "Torque", expr: "τ = Iα = r × F" },
    { name: "Angular momentum", expr: "L = Iω" },
    { name: "Parallel axes", expr: "I = I_cm + Md²" },
  ],
  "Gravitation": [
    { name: "Gravitational force", expr: "F = GMm/r²" },
    { name: "Escape velocity", expr: "v_e = √(2GM/R)" },
    { name: "Orbital velocity", expr: "v_o = √(GM/r)" },
  ],
  "Properties of Solids and Liquids": [
    { name: "Young's modulus", expr: "Y = (F/A)/(ΔL/L)" },
    { name: "Bernoulli", expr: "P + ½ρv² + ρgh = const" },
    { name: "Capillary rise", expr: "h = 2T·cos θ / (ρgr)" },
  ],
  "Thermodynamics": [
    { name: "First law", expr: "ΔU = Q − W" },
    { name: "Isothermal work", expr: "W = nRT·ln(V₂/V₁)" },
    { name: "Efficiency (Carnot)", expr: "η = 1 − T_c/T_h" },
  ],
  "Kinetic Theory of Gases": [
    { name: "RMS speed", expr: "v_rms = √(3RT/M)" },
    { name: "Pressure", expr: "P = ⅓·ρ·v_rms²" },
    { name: "Equipartition", expr: "U = (f/2)·nRT" },
  ],
  "Oscillations and Waves": [
    { name: "SHM displacement", expr: "x = A·sin(ωt + φ)" },
    { name: "Pendulum period", expr: "T = 2π√(L/g)" },
    { name: "Wave speed (string)", expr: "v = √(T/μ)" },
  ],
  "Electrostatics": [
    { name: "Coulomb's law", expr: "F = kq₁q₂/r²" },
    { name: "Field of point charge", expr: "E = kQ/r²" },
    { name: "Capacitor energy", expr: "U = ½CV² = Q²/2C" },
  ],
  "Current Electricity": [
    { name: "Ohm's law", expr: "V = IR" },
    { name: "Power dissipated", expr: "P = VI = I²R = V²/R" },
    { name: "Resistivity", expr: "R = ρL/A" },
  ],
  "Magnetic Effects of Current and Magnetism": [
    { name: "Biot–Savart", expr: "dB = (μ₀/4π)·I(dl × r̂)/r²" },
    { name: "Force on charge", expr: "F = qv × B" },
    { name: "Solenoid field", expr: "B = μ₀nI" },
  ],
  "Electromagnetic Induction and Alternating Currents": [
    { name: "Faraday's law", expr: "ε = −dΦ/dt" },
    { name: "Impedance (LCR)", expr: "Z = √(R² + (Xₗ − X_c)²)" },
    { name: "Resonance", expr: "ω₀ = 1/√(LC)" },
  ],
  "Optics": [
    { name: "Lens formula", expr: "1/v − 1/u = 1/f" },
    { name: "Fringe width", expr: "β = λD/d" },
    { name: "Brewster's law", expr: "tan θ_B = n" },
  ],
  "Dual Nature of Matter and Radiation": [
    { name: "Photoelectric eq.", expr: "K_max = hν − φ" },
    { name: "de Broglie wavelength", expr: "λ = h/p" },
    { name: "Photon energy", expr: "E = hν = hc/λ" },
  ],
  "Atoms and Nuclei": [
    { name: "Bohr radius (n-th)", expr: "rₙ = n²·a₀ / Z" },
    { name: "Hydrogen energy", expr: "Eₙ = −13.6·Z²/n² eV" },
    { name: "Mass-energy", expr: "E = Δm·c²" },
  ],
  "Units and Measurements": [
    { name: "Dimensional formula", expr: "[M^a L^b T^c]" },
    { name: "Relative error (product)", expr: "Δ(AB)/AB = ΔA/A + ΔB/B" },
    { name: "Least count (vernier)", expr: "LC = 1 MSD − 1 VSD" },
  ],
  "Electromagnetic Waves": [
    { name: "Speed of light", expr: "c = 1/√(μ₀ε₀) = E/B" },
    { name: "Intensity", expr: "I = ½ε₀cE₀²" },
    { name: "Energy density", expr: "u = ½ε₀E² + B²/(2μ₀)" },
  ],

  // ===== Chemistry =====
  "Some Basic Concepts in Chemistry": [
    { name: "Moles", expr: "n = m/M = N/Nₐ" },
    { name: "Molarity", expr: "M = n_solute / V_solution(L)" },
    { name: "Molality", expr: "m = n_solute / m_solvent(kg)" },
  ],
  "Atomic Structure": [
    { name: "Bohr energy", expr: "Eₙ = −13.6·Z²/n² eV" },
    { name: "Rydberg", expr: "1/λ = R_H·Z²(1/n₁² − 1/n₂²)" },
    { name: "de Broglie", expr: "λ = h/(mv)" },
  ],
  "Chemical Thermodynamics": [
    { name: "Gibbs energy", expr: "ΔG = ΔH − TΔS" },
    { name: "Equilibrium relation", expr: "ΔG° = −RT·ln K" },
    { name: "Enthalpy (const. P)", expr: "ΔH = ΔU + ΔnRT" },
  ],
  "Solutions": [
    { name: "Raoult's law", expr: "P = P°·x_solvent" },
    { name: "Boiling elevation", expr: "ΔT_b = K_b·m·i" },
    { name: "Osmotic pressure", expr: "π = iCRT" },
  ],
  "Equilibrium": [
    { name: "Equilibrium constant", expr: "K_c = [Products]^ν / [Reactants]^ν" },
    { name: "K_p vs K_c", expr: "K_p = K_c·(RT)^Δn" },
    { name: "pH", expr: "pH = −log[H⁺]" },
  ],
  "Redox Reactions and Electrochemistry": [
    { name: "Nernst", expr: "E = E° − (0.0591/n)·log Q" },
    { name: "Gibbs–EMF", expr: "ΔG = −nFE" },
    { name: "Molar conductivity", expr: "Λ_m = κ·1000 / C" },
  ],
  "Chemical Kinetics": [
    { name: "1st-order rate", expr: "ln([A]₀/[A]) = kt" },
    { name: "Half-life (1st)", expr: "t½ = 0.693/k" },
    { name: "Arrhenius", expr: "k = A·e^(−Eₐ/RT)" },
  ],
  "Chemical Bonding and Molecular Structure": [
    { name: "Bond order (MOT)", expr: "BO = ½(N_b − N_a)" },
    { name: "Formal charge", expr: "FC = V − L − ½S" },
    { name: "Dipole moment", expr: "μ = q·d" },
  ],

  // ===== Math =====
  "Sets, Relations and Functions": [
    { name: "Inclusion–exclusion", expr: "|A∪B| = |A| + |B| − |A∩B|" },
    { name: "De Morgan's", expr: "(A∪B)' = A'∩B'" },
    { name: "Composite function", expr: "(f∘g)(x) = f(g(x))" },
  ],
  "Complex Numbers and Quadratic Equations": [
    { name: "Modulus", expr: "|z| = √(a² + b²)" },
    { name: "Roots of ax²+bx+c", expr: "x = (−b ± √(b² − 4ac)) / 2a" },
    { name: "Sum / product of roots", expr: "α+β = −b/a,  αβ = c/a" },
  ],
  "Matrices and Determinants": [
    { name: "Inverse", expr: "A⁻¹ = adj(A) / |A|" },
    { name: "|AB|", expr: "|AB| = |A|·|B|" },
    { name: "Area of triangle", expr: "½·|det[[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|" },
  ],
  "Permutations and Combinations": [
    { name: "Permutations", expr: "P(n,r) = n! / (n−r)!" },
    { name: "Combinations", expr: "C(n,r) = n! / (r!(n−r)!)" },
    { name: "Identity", expr: "C(n,r) + C(n,r−1) = C(n+1,r)" },
  ],
  "Binomial Theorem": [
    { name: "Expansion", expr: "(a+b)ⁿ = Σ C(n,k)·aⁿ⁻ᵏ·bᵏ" },
    { name: "General term", expr: "T_{r+1} = C(n,r)·aⁿ⁻ʳ·bʳ" },
    { name: "Middle term (n even)", expr: "T_{n/2 + 1}" },
  ],
  "Sequence and Series": [
    { name: "AP n-th term", expr: "aₙ = a + (n−1)d" },
    { name: "AP sum", expr: "Sₙ = n/2·(2a + (n−1)d)" },
    { name: "GP sum (r≠1)", expr: "Sₙ = a(rⁿ − 1)/(r − 1)" },
  ],
  "Limit, Continuity and Differentiability": [
    { name: "Standard limit", expr: "lim_{x→0} sin x / x = 1" },
    { name: "L'Hôpital", expr: "lim f/g = lim f'/g' (0/0 or ∞/∞)" },
    { name: "Chain rule", expr: "d/dx[f(g(x))] = f'(g(x))·g'(x)" },
  ],
  "Integral Calculus": [
    { name: "Power rule", expr: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C,  n≠−1" },
    { name: "By parts", expr: "∫u dv = uv − ∫v du" },
    { name: "Standard form", expr: "∫dx/(x²+a²) = (1/a)·arctan(x/a) + C" },
  ],
  "Differential Equations": [
    { name: "Separable", expr: "dy/f(y) = g(x)dx" },
    { name: "Linear DE", expr: "y·I.F. = ∫Q·I.F. dx,  I.F. = e^∫P dx" },
    { name: "Homogeneous", expr: "y = vx  →  separable in v, x" },
  ],
  "Co-ordinate Geometry": [
    { name: "Distance", expr: "d = √((x₂−x₁)² + (y₂−y₁)²)" },
    { name: "Line (point–slope)", expr: "y − y₁ = m(x − x₁)" },
    { name: "Circle (standard)", expr: "(x−h)² + (y−k)² = r²" },
  ],
  "Three Dimensional Geometry": [
    { name: "Distance in 3D", expr: "d = √(Δx² + Δy² + Δz²)" },
    { name: "Line (vector form)", expr: "r⃗ = a⃗ + λb⃗" },
    { name: "Angle between lines", expr: "cos θ = (b⃗₁·b⃗₂)/(|b⃗₁||b⃗₂|)" },
  ],
  "Vector Algebra": [
    { name: "Dot product", expr: "a⃗·b⃗ = |a||b|·cos θ" },
    { name: "Cross product", expr: "|a⃗×b⃗| = |a||b|·sin θ" },
    { name: "Projection of a on b", expr: "(a⃗·b⃗)/|b⃗|" },
  ],
  "Statistics and Probability": [
    { name: "Variance", expr: "σ² = (Σx²)/n − (Σx/n)²" },
    { name: "Conditional prob.", expr: "P(A|B) = P(A∩B)/P(B)" },
    { name: "Bayes' theorem", expr: "P(A|B) = P(B|A)·P(A)/P(B)" },
  ],
  "Trigonometry": [
    { name: "Pythagorean", expr: "sin²θ + cos²θ = 1" },
    { name: "Sum to product", expr: "sin(A±B) = sin A·cos B ± cos A·sin B" },
    { name: "Double angle", expr: "cos 2θ = 1 − 2·sin²θ" },
  ],
};

// ---------- LocalStorage hook ----------
function useLocalState(key, initial) {
  const [val, setVal] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }, [key, val]);
  return [val, setVal];
}

// ---------- Default chapter state factory ----------
const buildDefaultChapters = () => {
  const out = {};
  Object.entries(SYLLABUS).forEach(([subject, chapters]) => {
    out[subject] = chapters.map((c) => ({
      name: c.name,
      done: false, // legacy flag, kept for back-compat (mirrors "fully done")
      confidence: 0, // 0 = not rated, 1-10 otherwise
      lastInteracted: null, // ISO string; set on any interaction
      // New per-chapter trackers:
      taughtInClass: false,
      moduleSolved: false,
      mainsPYQ: false,
      advPYQ: false,
    }));
  });
  return out;
};

// A chapter is "fully done" when the three practice trackers are all checked.
// (We consider the classroom teaching separately — it's a prerequisite milestone,
// not part of the mastery definition.)
function isFullyDone(chapter) {
  if (!chapter) return false;
  return !!(chapter.moduleSolved && chapter.mainsPYQ && chapter.advPYQ);
}

// How many trackers out of the four are ticked (used for progress rings).
function trackerCount(chapter) {
  if (!chapter) return 0;
  return (
    (chapter.taughtInClass ? 1 : 0) +
    (chapter.moduleSolved ? 1 : 0) +
    (chapter.mainsPYQ ? 1 : 0) +
    (chapter.advPYQ ? 1 : 0)
  );
}

// A chapter "needs revision" when it has ANY progress recorded
// (done OR confidence > 0) AND it's been more than
// REVISION_THRESHOLD_DAYS since the user last touched it.
function needsRevision(chapter) {
  if (!chapter) return false;
  if (!chapter.done && (!chapter.confidence || chapter.confidence === 0))
    return false;
  if (!chapter.lastInteracted) return false;
  const last = new Date(chapter.lastInteracted).getTime();
  const now = Date.now();
  const days = (now - last) / (1000 * 60 * 60 * 24);
  return days >= REVISION_THRESHOLD_DAYS;
}

function daysSince(iso) {
  if (!iso) return null;
  const then = new Date(iso).getTime();
  return Math.floor((Date.now() - then) / (1000 * 60 * 60 * 24));
}

// ---------- Main App ----------
export default function JEETrackerDashboard() {
  const [chapters, setChapters] = useLocalState(
    "jee:chapters:v1",
    buildDefaultChapters()
  );
  const [lastStudied, setLastStudied] = useLocalState("jee:lastStudied:v1", null);
  // Default target: JEE Main 2027 Session 1 (tentative late-Jan date).
  // Editable by the user — stored as ISO string.
  const [examDate, setExamDate] = useLocalState(
    "jee:examDate:v1",
    "2027-01-21"
  );
  const [mockTests, setMockTests] = useLocalState("jee:mockTests:v1", []);
  const [currentGoal, setCurrentGoal] = useLocalState(
    "jee:currentGoal:v1",
    ""
  );
  const [deepWork, setDeepWork] = useState(false);
  const [view, setView] = useState("overview");

  // Migration guard: if syllabus changes, merge new chapters in.
  useEffect(() => {
    setChapters((prev) => {
      const merged = { ...prev };
      let changed = false;
      Object.entries(SYLLABUS).forEach(([subject, chapters]) => {
        const existing = prev[subject] || [];
        const byName = new Map(existing.map((c) => [c.name, c]));
        const next = chapters.map((c) => {
          const found = byName.get(c.name);
          if (found) {
            // Backfill any missing fields (older data)
            const patched = { ...found };
            let patchedChanged = false;
            if (!("lastInteracted" in patched)) {
              patched.lastInteracted = null;
              patchedChanged = true;
            }
            // Back-compat: if the legacy 'done' flag was set, seed the 3
            // practice trackers so the user's progress isn't lost.
            if (!("taughtInClass" in patched)) {
              patched.taughtInClass = !!found.done;
              patchedChanged = true;
            }
            if (!("moduleSolved" in patched)) {
              patched.moduleSolved = !!found.done;
              patchedChanged = true;
            }
            if (!("mainsPYQ" in patched)) {
              patched.mainsPYQ = !!found.done;
              patchedChanged = true;
            }
            if (!("advPYQ" in patched)) {
              patched.advPYQ = !!found.done;
              patchedChanged = true;
            }
            if (patchedChanged) {
              changed = true;
              return patched;
            }
            return found;
          }
          changed = true;
          return {
            name: c.name,
            done: false,
            confidence: 0,
            lastInteracted: null,
            taughtInClass: false,
            moduleSolved: false,
            mainsPYQ: false,
            advPYQ: false,
          };
        });
        if (
          next.length !== existing.length ||
          next.some((c, i) => c.name !== existing[i]?.name)
        ) {
          changed = true;
        }
        merged[subject] = next;
      });
      return changed ? merged : prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Derived stats ----------
  const subjectStats = useMemo(() => {
    const s = {};
    Object.keys(SYLLABUS).forEach((subject) => {
      const list = chapters[subject] || [];
      const done = list.filter((c) => c.done).length;
      const total = list.length;
      const rated = list.filter((c) => c.confidence > 0);
      const avgConf =
        rated.length > 0
          ? rated.reduce((a, c) => a + c.confidence, 0) / rated.length
          : 0;
      s[subject] = {
        done,
        total,
        pct: total ? (done / total) * 100 : 0,
        avgConf,
      };
    });
    return s;
  }, [chapters]);

  const daysToExam = useMemo(() => {
    const target = new Date(examDate + "T00:00:00");
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const diff = Math.ceil(
      (target.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff;
  }, [examDate]);

  // ---------- Chapter mutators ----------
  // Flip any of the 4 per-chapter trackers (taughtInClass / moduleSolved /
  // mainsPYQ / advPYQ). Also auto-updates the legacy 'done' flag so the rest
  // of the app (progress bars, subject cards) keeps working.
  const setTracker = (subject, idx, field) => {
    const now = new Date().toISOString();
    setChapters((prev) => ({
      ...prev,
      [subject]: prev[subject].map((c, i) => {
        if (i !== idx) return c;
        const updated = { ...c, [field]: !c[field], lastInteracted: now };
        updated.done = isFullyDone(updated); // modules + mains + adv
        return updated;
      }),
    }));
  };

  // Back-compat shim: the old Chapters view still calls onToggle to flip "done".
  // We treat this as toggling all three practice trackers together.
  const toggleDone = (subject, idx) => {
    const now = new Date().toISOString();
    setChapters((prev) => ({
      ...prev,
      [subject]: prev[subject].map((c, i) => {
        if (i !== idx) return c;
        const currentlyDone = isFullyDone(c);
        const next = !currentlyDone;
        const updated = {
          ...c,
          moduleSolved: next,
          mainsPYQ: next,
          advPYQ: next,
          lastInteracted: now,
        };
        updated.done = isFullyDone(updated);
        return updated;
      }),
    }));
  };

  const setConfidence = (subject, idx, val) => {
    const now = new Date().toISOString();
    setChapters((prev) => ({
      ...prev,
      [subject]: prev[subject].map((c, i) =>
        i === idx
          ? { ...c, confidence: val, lastInteracted: now }
          : c
      ),
    }));
  };

  // Explicit "I just revised this" action — resets the revision timer.
  const markRevised = (subject, chapterName) => {
    const now = new Date().toISOString();
    setChapters((prev) => ({
      ...prev,
      [subject]: prev[subject].map((c) =>
        c.name === chapterName ? { ...c, lastInteracted: now } : c
      ),
    }));
  };

  const recordStudySession = (subject, minutes) => {
    setLastStudied({
      subject,
      minutes,
      at: new Date().toISOString(),
    });
  };

  // ---------- Render ----------
  // Deep Work mode fully replaces the UI — no sidebar, no stats.
  if (deepWork) {
    return (
      <DeepWorkMode
        goal={currentGoal}
        setGoal={setCurrentGoal}
        onExit={() => setDeepWork(false)}
      />
    );
  }

  return (
    <div
      className="min-h-screen w-full flex"
      style={{
        background:
          "radial-gradient(ellipse at top left, #1a1d23 0%, #0f1114 60%, #0a0b0d 100%)",
        color: "#e8e6e1",
        fontFamily:
          "'Fraunces', 'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Load fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        body { font-family: 'Fraunces', Georgia, serif; }
        .mono { font-family: 'JetBrains Mono', monospace; font-feature-settings: "tnum"; }
        .grain::before {
          content: "";
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity: 0.35; pointer-events: none; mix-blend-mode: overlay;
        }
        .fade-in { animation: fade .5s ease both; }
        @keyframes fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          width: 14px; height: 14px; border-radius: 50%;
          background: #e8e6e1; border: 2px solid #0a0b0d; cursor: pointer;
        }
        input[type=range] { -webkit-appearance: none; background: transparent; }
        input[type=range]::-webkit-slider-runnable-track {
          height: 3px; background: rgba(232,230,225,0.18); border-radius: 999px;
        }
        .scroll-thin::-webkit-scrollbar { width: 6px; }
        .scroll-thin::-webkit-scrollbar-track { background: transparent; }
        .scroll-thin::-webkit-scrollbar-thumb { background: rgba(232,230,225,0.12); border-radius: 999px; }
      `}</style>

      {/* ---------- Sidebar ---------- */}
      <aside
        className="hidden md:flex flex-col w-64 border-r shrink-0"
        style={{
          borderColor: "rgba(232,230,225,0.08)",
          background:
            "linear-gradient(180deg, rgba(26,29,35,0.6) 0%, rgba(15,17,20,0.4) 100%)",
        }}
      >
        <div className="px-7 pt-8 pb-6">
          <div
            className="text-[11px] mono uppercase tracking-[0.22em]"
            style={{ color: "rgba(232,230,225,0.45)" }}
          >
            IIT Bound
          </div>
          <div
            className="mt-1 text-[28px] leading-none font-medium italic"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            JEE<span style={{ color: "#e8a87c" }}>.</span>
            <span className="not-italic font-light"> tracker</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {[
            { key: "overview", label: "Overview", Icon: LayoutDashboard },
            { key: "syllabus", label: "Syllabus", Icon: BookMarked },
            { key: "chapters", label: "Chapters", Icon: BookOpenCheck },
            { key: "heatmap", label: "Confidence", Icon: Flame },
            { key: "mocks", label: "Mock Tests", Icon: BarChart3 },
            { key: "timer", label: "Pomodoro", Icon: Timer },
          ].map(({ key, label, Icon }) => {
            const active = view === key;
            return (
              <button
                key={key}
                onClick={() => setView(key)}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-all group"
                style={{
                  background: active ? "rgba(232,168,124,0.08)" : "transparent",
                  color: active ? "#e8a87c" : "rgba(232,230,225,0.65)",
                  borderLeft: active
                    ? "2px solid #e8a87c"
                    : "2px solid transparent",
                }}
              >
                <Icon size={16} strokeWidth={1.5} />
                <span
                  className="text-[15px]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {label}
                </span>
                {active && (
                  <ChevronRight
                    size={14}
                    strokeWidth={1.5}
                    className="ml-auto"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div
          className="px-6 py-5 border-t space-y-4"
          style={{ borderColor: "rgba(232,230,225,0.08)" }}
        >
          <button
            onClick={() => setDeepWork(true)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-sm transition-all group"
            style={{
              background: "rgba(198,160,220,0.06)",
              border: "1px solid rgba(198,160,220,0.2)",
              color: "#c6a0dc",
            }}
          >
            <span className="flex items-center gap-2">
              <Zap size={14} strokeWidth={1.5} />
              <span
                className="mono text-[11px] uppercase tracking-[0.22em]"
              >
                Deep Work
              </span>
            </span>
            <ChevronRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>

          <div>
            <div
              className="mono text-[10px] uppercase tracking-[0.2em] mb-2"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              Target Exam
            </div>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full bg-transparent mono text-[13px] outline-none py-1"
              style={{
                color: "#e8e6e1",
                borderBottom: "1px solid rgba(232,230,225,0.15)",
                colorScheme: "dark",
              }}
            />
          </div>
        </div>
      </aside>

      {/* ---------- Main area ---------- */}
      <main className="flex-1 relative grain overflow-hidden">
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12 py-10 md:py-14">
          {/* Mobile nav */}
          <div className="md:hidden flex gap-2 mb-8 overflow-x-auto scroll-thin">
            {[
              { key: "overview", label: "Overview" },
              { key: "syllabus", label: "Syllabus" },
              { key: "chapters", label: "Chapters" },
              { key: "heatmap", label: "Heatmap" },
              { key: "mocks", label: "Mocks" },
              { key: "timer", label: "Timer" },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className="px-4 py-2 rounded-full text-sm whitespace-nowrap mono"
                style={{
                  background:
                    view === key
                      ? "rgba(232,168,124,0.12)"
                      : "rgba(232,230,225,0.04)",
                  color: view === key ? "#e8a87c" : "rgba(232,230,225,0.6)",
                }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => setDeepWork(true)}
              className="px-4 py-2 rounded-full text-sm whitespace-nowrap mono inline-flex items-center gap-1.5"
              style={{
                background: "rgba(198,160,220,0.1)",
                color: "#c6a0dc",
                border: "1px solid rgba(198,160,220,0.2)",
              }}
            >
              <Zap size={12} strokeWidth={1.5} />
              Deep Work
            </button>
          </div>

          {view === "overview" && (
            <OverviewView
              subjectStats={subjectStats}
              daysToExam={daysToExam}
              examDate={examDate}
              lastStudied={lastStudied}
              chapters={chapters}
              onJumpToChapters={() => setView("syllabus")}
            />
          )}

          {view === "syllabus" && (
            <SyllabusView
              chapters={chapters}
              subjectStats={subjectStats}
              onToggle={toggleDone}
              onConfidence={setConfidence}
              onMarkRevised={markRevised}
              onSetTracker={setTracker}
            />
          )}

          {view === "chapters" && (
            <ChaptersView
              chapters={chapters}
              onToggle={toggleDone}
              onConfidence={setConfidence}
              onMarkRevised={markRevised}
              onSetTracker={setTracker}
            />
          )}

          {view === "heatmap" && <HeatmapView chapters={chapters} />}

          {view === "mocks" && (
            <MockTestsView
              mockTests={mockTests}
              setMockTests={setMockTests}
            />
          )}

          {view === "timer" && (
            <PomodoroView onSessionComplete={recordStudySession} />
          )}
        </div>
      </main>
    </div>
  );
}

// ==================== OVERVIEW ====================
function OverviewView({
  subjectStats,
  daysToExam,
  examDate,
  lastStudied,
  chapters,
  onJumpToChapters,
}) {
  const totalDone = Object.values(subjectStats).reduce(
    (a, s) => a + s.done,
    0
  );
  const totalChapters = Object.values(subjectStats).reduce(
    (a, s) => a + s.total,
    0
  );
  const overallPct = totalChapters
    ? Math.round((totalDone / totalChapters) * 100)
    : 0;

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <div
            className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
            style={{ color: "rgba(232,230,225,0.45)" }}
          >
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </div>
          <h1
            className="text-5xl md:text-6xl leading-[1.05] font-light"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Overview<span style={{ color: "#e8a87c" }}>.</span>
          </h1>
          <p
            className="mt-3 text-[15px] italic max-w-md"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            {overallPct}% of the syllabus complete — {totalChapters - totalDone}{" "}
            chapters to go.
          </p>
        </div>

        <CountdownBadge days={daysToExam} examDate={examDate} />
      </div>

      {/* Subject cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {Object.keys(SYLLABUS).map((subject) => (
          <SubjectCard
            key={subject}
            subject={subject}
            stats={subjectStats[subject]}
            onClick={onJumpToChapters}
          />
        ))}
      </div>

      {/* Revision due banner (only if anything needs revision) */}
      <RevisionDueBanner
        chapters={chapters}
        onReview={onJumpToChapters}
      />

      {/* Syllabus Coverage (taught / fully done) */}
      <div className="mt-5">
        <SyllabusCoverageCard chapters={chapters} />
      </div>

      {/* Secondary row: Last studied + Quick stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mt-5">
        <div className="md:col-span-3">
          <LastStudiedCard lastStudied={lastStudied} />
        </div>
        <div className="md:col-span-2">
          <QuickStatsCard
            subjectStats={subjectStats}
            chapters={chapters}
          />
        </div>
      </div>
    </div>
  );
}

function RevisionDueBanner({ chapters, onReview }) {
  const due = useMemo(() => {
    const out = [];
    Object.entries(chapters).forEach(([subject, list]) => {
      list.forEach((c) => {
        if (needsRevision(c)) {
          out.push({
            subject,
            name: c.name,
            days: daysSince(c.lastInteracted),
          });
        }
      });
    });
    // Sort by oldest first — those need attention most
    return out.sort((a, b) => b.days - a.days);
  }, [chapters]);

  if (due.length === 0) return null;

  // Cap the preview; overflow shown as "+N more"
  const preview = due.slice(0, 4);
  const overflow = due.length - preview.length;

  return (
    <div
      className="p-5 md:p-6 rounded-sm mb-2 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(226,139,124,0.08) 0%, rgba(226,139,124,0.02) 100%)",
        border: "1px solid rgba(226,139,124,0.25)",
      }}
    >
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <div
            className="w-9 h-9 rounded-sm flex items-center justify-center shrink-0 mt-0.5"
            style={{
              background: "rgba(226,139,124,0.12)",
              border: "1px solid rgba(226,139,124,0.3)",
            }}
          >
            <Eye size={15} strokeWidth={1.5} style={{ color: "#e28b7c" }} />
          </div>
          <div>
            <div
              className="mono text-[10px] uppercase tracking-[0.22em] mb-1"
              style={{ color: "#e28b7c" }}
            >
              Needs revision · {due.length} chapter
              {due.length === 1 ? "" : "s"}
            </div>
            <div
              className="text-lg md:text-xl font-light italic"
              style={{
                fontFamily: "'Fraunces', serif",
                color: "rgba(232,230,225,0.9)",
              }}
            >
              Chapters you haven't touched in {REVISION_THRESHOLD_DAYS}+ days.
            </div>
          </div>
        </div>

        <button
          onClick={onReview}
          className="px-4 py-2 rounded-sm mono text-[10px] uppercase tracking-[0.22em] whitespace-nowrap transition-all"
          style={{
            background: "rgba(226,139,124,0.12)",
            border: "1px solid rgba(226,139,124,0.35)",
            color: "#e28b7c",
          }}
        >
          Review now →
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {preview.map((c, i) => {
          const meta = SUBJECT_META[c.subject];
          return (
            <div
              key={i}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(232,230,225,0.03)",
                border: `1px solid ${meta.accent}33`,
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: meta.accent }}
              />
              <span
                className="text-[13px]"
                style={{
                  color: "rgba(232,230,225,0.85)",
                  fontFamily: "'Fraunces', serif",
                }}
              >
                {c.name}
              </span>
              <span
                className="mono text-[10px]"
                style={{ color: "rgba(232,230,225,0.4)" }}
              >
                {c.days}d
              </span>
            </div>
          );
        })}
        {overflow > 0 && (
          <div
            className="inline-flex items-center px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(232,230,225,0.03)",
              border: "1px dashed rgba(232,230,225,0.15)",
            }}
          >
            <span
              className="mono text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(232,230,225,0.55)" }}
            >
              +{overflow} more
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Syllabus Coverage card ----------
// Shows overall coverage: how many chapters have been taught in class across
// all subjects, and of those, how many are fully mastered (all 3 practice
// trackers ticked). Also shows a per-subject breakdown.
function SyllabusCoverageCard({ chapters }) {
  const stats = useMemo(() => {
    const per = {};
    let totalChapters = 0,
      totalTaught = 0,
      totalFullyDone = 0;
    Object.entries(chapters).forEach(([subject, list]) => {
      const total = list.length;
      const taught = list.filter((c) => c.taughtInClass).length;
      // "Fully done" requires modules + mains + adv (see isFullyDone).
      // We count it inside the "taught" set so the fraction is meaningful.
      const fullyOfTaught = list.filter(
        (c) => c.taughtInClass && isFullyDone(c)
      ).length;
      per[subject] = { total, taught, fullyOfTaught };
      totalChapters += total;
      totalTaught += taught;
      totalFullyDone += fullyOfTaught;
    });
    return { per, totalChapters, totalTaught, totalFullyDone };
  }, [chapters]);

  const taughtPct = stats.totalChapters
    ? (stats.totalTaught / stats.totalChapters) * 100
    : 0;
  const masteryPct = stats.totalTaught
    ? (stats.totalFullyDone / stats.totalTaught) * 100
    : 0;

  return (
    <div
      className="p-6 md:p-7 rounded-sm relative overflow-hidden"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <BookOpenCheck
          size={14}
          strokeWidth={1.5}
          style={{ color: "#e8a87c" }}
        />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          Syllabus coverage
        </div>
      </div>

      {/* Two hero numbers */}
      <div className="grid grid-cols-2 gap-6 md:gap-8 mb-6">
        {/* Taught in class */}
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span
              className="text-5xl md:text-6xl font-light mono"
              style={{ color: "#e8a87c", letterSpacing: "-0.02em" }}
            >
              {stats.totalTaught}
            </span>
            <span
              className="mono text-[13px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              / {stats.totalChapters}
            </span>
          </div>
          <div
            className="mono text-[10px] uppercase tracking-[0.22em] mb-2"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            Taught in class
          </div>
          <div
            className="h-[3px] w-full rounded-full"
            style={{ background: "rgba(232,230,225,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${taughtPct}%`,
                background: "#e8a87c",
                boxShadow: "0 0 8px rgba(232,168,124,0.5)",
              }}
            />
          </div>
        </div>

        {/* Fully mastered */}
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span
              className="text-5xl md:text-6xl font-light mono"
              style={{ color: "#a8c686", letterSpacing: "-0.02em" }}
            >
              {stats.totalFullyDone}
            </span>
            <span
              className="mono text-[13px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              / {stats.totalTaught || 0}
            </span>
          </div>
          <div
            className="mono text-[10px] uppercase tracking-[0.22em] mb-2"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            Fully done (of taught)
          </div>
          <div
            className="h-[3px] w-full rounded-full"
            style={{ background: "rgba(232,230,225,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${masteryPct}%`,
                background: "#a8c686",
                boxShadow: "0 0 8px rgba(168,198,134,0.5)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Per-subject breakdown */}
      <div
        className="pt-5 space-y-2.5"
        style={{ borderTop: "1px solid rgba(232,230,225,0.06)" }}
      >
        <div
          className="mono text-[10px] uppercase tracking-[0.22em] mb-1"
          style={{ color: "rgba(232,230,225,0.45)" }}
        >
          By subject
        </div>
        {Object.keys(SYLLABUS).map((subject) => {
          const meta = SUBJECT_META[subject];
          const s = stats.per[subject];
          return (
            <div
              key={subject}
              className="flex items-center gap-3 text-[13px]"
            >
              <div className="flex items-center gap-2 w-28 shrink-0">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: meta.accent }}
                />
                <span
                  style={{
                    color: "rgba(232,230,225,0.85)",
                    fontFamily: "'Fraunces', serif",
                  }}
                >
                  {subject}
                </span>
              </div>

              <div className="flex-1 flex items-center gap-2 min-w-0">
                <div
                  className="relative flex-1 h-[3px] rounded-full"
                  style={{ background: "rgba(232,230,225,0.06)" }}
                >
                  {/* Taught bar (lighter) */}
                  <div
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{
                      width: `${(s.taught / s.total) * 100}%`,
                      background: `${meta.accent}55`,
                    }}
                  />
                  {/* Fully-done bar (solid, inside the taught region) */}
                  <div
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{
                      width: `${(s.fullyOfTaught / s.total) * 100}%`,
                      background: meta.accent,
                      boxShadow: `0 0 6px ${meta.accent}77`,
                    }}
                  />
                </div>
              </div>

              <div
                className="mono text-[11px] shrink-0 w-24 text-right"
                style={{ color: "rgba(232,230,225,0.55)" }}
              >
                <span style={{ color: meta.accent }}>
                  {s.fullyOfTaught}
                </span>
                <span style={{ color: "rgba(232,230,225,0.35)" }}>
                  {" / "}
                </span>
                <span style={{ color: meta.accent }}>{s.taught}</span>
                <span style={{ color: "rgba(232,230,225,0.35)" }}>
                  {" / "}
                  {s.total}
                </span>
              </div>
            </div>
          );
        })}
        <div
          className="mono text-[9px] pt-1 italic"
          style={{ color: "rgba(232,230,225,0.35)" }}
        >
          done / taught / total
        </div>
      </div>
    </div>
  );
}

function CountdownBadge({ days, examDate }) {
  const label =
    days < 0
      ? "since exam"
      : days === 0
      ? "exam today"
      : days === 1
      ? "day to go"
      : "days to go";

  return (
    <div
      className="relative px-7 py-5 rounded-sm"
      style={{
        background:
          "linear-gradient(135deg, rgba(232,168,124,0.08) 0%, rgba(232,168,124,0.02) 100%)",
        border: "1px solid rgba(232,168,124,0.22)",
      }}
    >
      <div
        className="mono text-[10px] uppercase tracking-[0.22em] mb-1"
        style={{ color: "rgba(232,168,124,0.75)" }}
      >
        JEE Main · Session 1
      </div>
      <div className="flex items-baseline gap-3">
        <div
          className="text-5xl font-light mono"
          style={{ color: "#e8a87c" }}
        >
          {Math.abs(days)}
        </div>
        <div
          className="text-sm italic"
          style={{ color: "rgba(232,230,225,0.6)" }}
        >
          {label}
        </div>
      </div>
      <div
        className="mono text-[10px] mt-1"
        style={{ color: "rgba(232,230,225,0.4)" }}
      >
        {new Date(examDate + "T00:00:00").toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </div>
    </div>
  );
}

function SubjectCard({ subject, stats, onClick }) {
  const meta = SUBJECT_META[subject];
  const Icon = meta.icon;
  const pct = Math.round(stats.pct);

  return (
    <button
      onClick={onClick}
      className="group relative text-left p-6 rounded-sm overflow-hidden transition-all hover:scale-[1.01]"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      {/* Decorative corner */}
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-60 blur-2xl"
        style={{ background: meta.accentSoft }}
      />

      <div className="relative flex items-center justify-between mb-8">
        <div
          className="w-10 h-10 rounded-sm flex items-center justify-center"
          style={{
            background: meta.accentSoft,
            border: `1px solid ${meta.accent}33`,
          }}
        >
          <Icon size={18} strokeWidth={1.5} style={{ color: meta.accent }} />
        </div>
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.4)" }}
        >
          {stats.done}/{stats.total}
        </div>
      </div>

      <div
        className="text-[11px] mono uppercase tracking-[0.22em] mb-1"
        style={{ color: "rgba(232,230,225,0.5)" }}
      >
        Subject
      </div>
      <div
        className="text-3xl font-light mb-5"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        {subject}
      </div>

      {/* Progress */}
      <div className="relative mb-2">
        <div
          className="h-[3px] w-full rounded-full"
          style={{ background: "rgba(232,230,225,0.08)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${meta.accent} 0%, ${meta.accent}aa 100%)`,
              boxShadow: `0 0 12px ${meta.accent}66`,
            }}
          />
        </div>
      </div>

      <div className="flex items-baseline justify-between mt-3">
        <div className="flex items-baseline gap-1">
          <span
            className="text-4xl font-light mono"
            style={{ color: meta.accent }}
          >
            {pct}
          </span>
          <span
            className="mono text-sm"
            style={{ color: "rgba(232,230,225,0.4)" }}
          >
            %
          </span>
        </div>
        {stats.avgConf > 0 && (
          <div className="text-right">
            <div
              className="mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              Avg confidence
            </div>
            <div
              className="text-[15px] italic"
              style={{ color: "rgba(232,230,225,0.8)" }}
            >
              {stats.avgConf.toFixed(1)} / 10
            </div>
          </div>
        )}
      </div>
    </button>
  );
}

function LastStudiedCard({ lastStudied }) {
  return (
    <div
      className="h-full p-6 rounded-sm relative overflow-hidden"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <Clock size={14} strokeWidth={1.5} style={{ color: "#e8a87c" }} />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          Last studied
        </div>
      </div>

      {lastStudied ? (
        <div>
          <div
            className="text-3xl font-light italic mb-1"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {lastStudied.subject}
          </div>
          <div
            className="text-sm"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            {formatRelativeTime(lastStudied.at)} ·{" "}
            <span className="mono" style={{ color: "#e8a87c" }}>
              {lastStudied.minutes} min
            </span>{" "}
            session logged
          </div>
        </div>
      ) : (
        <div>
          <div
            className="text-2xl font-light italic"
            style={{
              fontFamily: "'Fraunces', serif",
              color: "rgba(232,230,225,0.6)",
            }}
          >
            No sessions yet.
          </div>
          <div
            className="text-sm mt-1"
            style={{ color: "rgba(232,230,225,0.4)" }}
          >
            Start a Pomodoro to log your first session.
          </div>
        </div>
      )}
    </div>
  );
}

function QuickStatsCard({ subjectStats, chapters }) {
  // count high-confidence chapters (8-10)
  const stats = useMemo(() => {
    let strong = 0,
      weak = 0,
      rated = 0;
    Object.values(chapters).forEach((list) => {
      list.forEach((c) => {
        if (c.confidence > 0) {
          rated++;
          if (c.confidence >= 8) strong++;
          if (c.confidence <= 3) weak++;
        }
      });
    });
    return { strong, weak, rated };
  }, [chapters]);

  return (
    <div
      className="h-full p-6 rounded-sm"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <Target size={14} strokeWidth={1.5} style={{ color: "#a8c686" }} />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          At a glance
        </div>
      </div>
      <div className="space-y-3">
        <StatRow
          label="Strong chapters"
          value={stats.strong}
          hint="conf ≥ 8"
          color="#a8c686"
        />
        <StatRow
          label="Need work"
          value={stats.weak}
          hint="conf ≤ 3"
          color="#e28b7c"
        />
        <StatRow
          label="Rated"
          value={stats.rated}
          hint="chapters"
          color="#e8e6e1"
        />
      </div>
    </div>
  );
}

function StatRow({ label, value, hint, color }) {
  return (
    <div className="flex items-baseline justify-between">
      <div
        className="text-[14px]"
        style={{ color: "rgba(232,230,225,0.75)" }}
      >
        {label}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-light mono" style={{ color }}>
          {value}
        </span>
        <span
          className="mono text-[10px] uppercase tracking-[0.18em]"
          style={{ color: "rgba(232,230,225,0.35)" }}
        >
          {hint}
        </span>
      </div>
    </div>
  );
}

// ==================== SYLLABUS (accordion) ====================
function SyllabusView({
  chapters,
  subjectStats,
  onToggle,
  onConfidence,
  onMarkRevised,
  onSetTracker,
}) {
  // Track which subject accordions are open.
  // Default: Physics open so users see the pattern immediately.
  const [openSubjects, setOpenSubjects] = useState({
    Physics: true,
    Chemistry: false,
    Math: false,
  });
  // Track which individual chapters have their subtopics expanded.
  const [openChapters, setOpenChapters] = useState({});
  // Tooltip state for formula popups
  const tooltip = useFormulaTooltip();

  const toggleSubject = (s) =>
    setOpenSubjects((p) => ({ ...p, [s]: !p[s] }));
  const toggleChapter = (key) =>
    setOpenChapters((p) => ({ ...p, [key]: !p[key] }));

  const expandAll = () =>
    setOpenSubjects({ Physics: true, Chemistry: true, Math: true });
  const collapseAll = () => {
    setOpenSubjects({ Physics: false, Chemistry: false, Math: false });
    setOpenChapters({});
  };

  return (
    <div className="fade-in">
      <div className="mb-10 flex items-end justify-between flex-wrap gap-4">
        <div>
          <div
            className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
            style={{ color: "rgba(232,230,225,0.45)" }}
          >
            Official syllabus · JEE Main 2026
          </div>
          <h1
            className="text-5xl md:text-6xl font-light"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Syllabus<span style={{ color: "#e8a87c" }}>.</span>
          </h1>
          <p
            className="mt-3 text-[15px] italic max-w-lg"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            Expand each subject to see its chapters. Tick the ones you've
            finished and rate your confidence — everything flows back to the
            Overview.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={expandAll}
            className="px-4 py-2 rounded-full mono text-[11px] uppercase tracking-[0.18em]"
            style={{
              background: "rgba(232,230,225,0.03)",
              border: "1px solid rgba(232,230,225,0.1)",
              color: "rgba(232,230,225,0.7)",
            }}
          >
            Expand all
          </button>
          <button
            onClick={collapseAll}
            className="px-4 py-2 rounded-full mono text-[11px] uppercase tracking-[0.18em]"
            style={{
              background: "rgba(232,230,225,0.03)",
              border: "1px solid rgba(232,230,225,0.1)",
              color: "rgba(232,230,225,0.7)",
            }}
          >
            Collapse all
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(SYLLABUS).map(([subject, chapterDefs]) => {
          const meta = SUBJECT_META[subject];
          const Icon = meta.icon;
          const stats = subjectStats[subject];
          const isOpen = openSubjects[subject];
          const list = chapters[subject] || [];

          return (
            <section
              key={subject}
              className="rounded-sm overflow-hidden"
              style={{
                border: "1px solid rgba(232,230,225,0.08)",
                background: "rgba(232,230,225,0.02)",
              }}
            >
              {/* Subject header / accordion trigger */}
              <button
                onClick={() => toggleSubject(subject)}
                className="w-full flex items-center gap-4 px-5 md:px-7 py-5 text-left transition-colors"
                style={{
                  background: isOpen ? meta.accentSoft : "transparent",
                }}
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
                  style={{
                    background: meta.accentSoft,
                    border: `1px solid ${meta.accent}33`,
                  }}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: meta.accent }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div
                    className="mono text-[10px] uppercase tracking-[0.22em] mb-1"
                    style={{ color: "rgba(232,230,225,0.45)" }}
                  >
                    Subject
                  </div>
                  <div
                    className="text-2xl md:text-[28px] font-light leading-none"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {subject}
                  </div>
                </div>

                {/* Inline progress */}
                <div className="hidden sm:block w-40 shrink-0">
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span
                      className="mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: "rgba(232,230,225,0.5)" }}
                    >
                      Progress
                    </span>
                    <span
                      className="mono text-[11px]"
                      style={{ color: meta.accent }}
                    >
                      {stats.done}/{stats.total}
                    </span>
                  </div>
                  <div
                    className="h-[3px] w-full rounded-full"
                    style={{ background: "rgba(232,230,225,0.08)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${stats.pct}%`,
                        background: meta.accent,
                        boxShadow: `0 0 8px ${meta.accent}66`,
                      }}
                    />
                  </div>
                </div>

                <div
                  className="shrink-0 ml-2 transition-transform"
                  style={{
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    color: "rgba(232,230,225,0.5)",
                  }}
                >
                  <ChevronDown size={18} strokeWidth={1.5} />
                </div>
              </button>

              {/* Accordion body */}
              {isOpen && (
                <div
                  style={{
                    borderTop: "1px solid rgba(232,230,225,0.06)",
                  }}
                >
                  {chapterDefs.map((def, idx) => {
                    const chapter = list.find((c) => c.name === def.name) || {
                      name: def.name,
                      done: false,
                      confidence: 0,
                    };
                    const realIdx = list.findIndex((c) => c.name === def.name);
                    const key = `${subject}:${def.name}`;
                    const topicsOpen = openChapters[key];
                    return (
                      <SyllabusChapterRow
                        key={def.name}
                        number={idx + 1}
                        def={def}
                        chapter={chapter}
                        accent={meta.accent}
                        topicsOpen={topicsOpen}
                        onToggleTopics={() => toggleChapter(key)}
                        onToggleDone={() => onToggle(subject, realIdx)}
                        onConfidence={(v) =>
                          onConfidence(subject, realIdx, v)
                        }
                        onSetTracker={(field) =>
                          onSetTracker(subject, realIdx, field)
                        }
                        onMarkRevised={() =>
                          onMarkRevised(subject, def.name)
                        }
                        onShowFormulas={(el) =>
                          tooltip.show(def.name, meta.accent, el)
                        }
                        onHideFormulas={tooltip.hide}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Floating formula tooltip */}
      <FormulaTooltip
        chapterName={tooltip.active?.chapterName}
        accent={tooltip.active?.accent}
        visible={!!tooltip.active}
        anchorRect={tooltip.active?.rect}
      />
    </div>
  );
}

function SyllabusChapterRow({
  number,
  def,
  chapter,
  accent,
  topicsOpen,
  onToggleTopics,
  onToggleDone,
  onConfidence,
  onSetTracker,
  onMarkRevised,
  onShowFormulas,
  onHideFormulas,
}) {
  const confColor = confidenceColor(chapter.confidence);
  const hasTopics = def.topics && def.topics.length > 0;
  const fullyDone = isFullyDone(chapter);
  const showFormulasOnHover = fullyDone;
  const revisionNeeded = needsRevision(chapter);
  const trackers = trackerCount(chapter);

  return (
    <div
      style={{
        borderBottom: "1px solid rgba(232,230,225,0.04)",
        background: revisionNeeded
          ? "rgba(226,139,124,0.04)"
          : fullyDone
          ? "rgba(168,198,134,0.03)"
          : "transparent",
        borderLeft: revisionNeeded
          ? "2px solid rgba(226,139,124,0.5)"
          : fullyDone
          ? `2px solid ${accent}66`
          : "2px solid transparent",
      }}
    >
      <div className="flex items-start gap-3 md:gap-4 px-5 md:px-7 py-4">
        {/* Number */}
        <div
          className="mono text-[11px] pt-1 w-6 shrink-0 text-right"
          style={{ color: "rgba(232,230,225,0.3)" }}
        >
          {String(number).padStart(2, "0")}
        </div>

        {/* Progress ring showing trackers completed (0-4) */}
        <div
          className="shrink-0 mt-0.5 relative"
          style={{ width: 22, height: 22 }}
          title={`${trackers} of 4 trackers complete`}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" className="-rotate-90">
            <circle
              cx="11"
              cy="11"
              r="9"
              fill="none"
              stroke="rgba(232,230,225,0.12)"
              strokeWidth="1.5"
            />
            <circle
              cx="11"
              cy="11"
              r="9"
              fill="none"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={`${(trackers / 4) * 56.55} 56.55`}
              style={{ transition: "stroke-dasharray 0.3s ease" }}
            />
          </svg>
          {fullyDone ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 6.5L5 9L10 3"
                  stroke={accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center mono"
              style={{
                fontSize: 9,
                color: trackers > 0 ? accent : "rgba(232,230,225,0.4)",
              }}
            >
              {trackers}
            </div>
          )}
        </div>

        {/* Name + optional expander */}
        <div className="flex-1 min-w-0">
          <div
            className="flex items-center gap-2 flex-wrap"
            onMouseEnter={(e) =>
              showFormulasOnHover &&
              onShowFormulas &&
              onShowFormulas(e.currentTarget)
            }
            onMouseLeave={() =>
              showFormulasOnHover && onHideFormulas && onHideFormulas()
            }
            onFocus={(e) =>
              showFormulasOnHover &&
              onShowFormulas &&
              onShowFormulas(e.currentTarget)
            }
            onBlur={() =>
              showFormulasOnHover && onHideFormulas && onHideFormulas()
            }
          >
            <button
              onClick={hasTopics ? onToggleTopics : undefined}
              className="flex items-center gap-2 text-left"
              style={{ cursor: hasTopics ? "pointer" : "default" }}
            >
              <span
                className="text-[16px] leading-snug"
                style={{
                  color: fullyDone
                    ? "rgba(232,230,225,0.65)"
                    : "rgba(232,230,225,0.92)",
                  textDecoration: fullyDone ? "line-through" : "none",
                  textDecorationColor: "rgba(232,230,225,0.35)",
                  fontFamily: "'Fraunces', serif",
                }}
              >
                {def.name}
              </span>
              {hasTopics && (
                <span
                  className="transition-transform shrink-0"
                  style={{
                    transform: topicsOpen ? "rotate(45deg)" : "rotate(0deg)",
                    color: "rgba(232,230,225,0.35)",
                  }}
                >
                  <Plus size={14} strokeWidth={1.5} />
                </span>
              )}
            </button>

            {/* Revision badge */}
            <RevisionBadge
              chapter={chapter}
              accent={accent}
              onMarkRevised={onMarkRevised}
            />
          </div>

          {/* Four tracker chips */}
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            <TrackerChip
              label="Class"
              active={chapter.taughtInClass}
              accent={accent}
              onClick={() => onSetTracker && onSetTracker("taughtInClass")}
              title="Taught in class"
            />
            <TrackerChip
              label="Modules"
              active={chapter.moduleSolved}
              accent={accent}
              onClick={() => onSetTracker && onSetTracker("moduleSolved")}
              title="Module solved"
            />
            <TrackerChip
              label="Mains PYQ"
              active={chapter.mainsPYQ}
              accent={accent}
              onClick={() => onSetTracker && onSetTracker("mainsPYQ")}
              title="Mains PYQs done"
            />
            <TrackerChip
              label="Adv PYQ"
              active={chapter.advPYQ}
              accent={accent}
              onClick={() => onSetTracker && onSetTracker("advPYQ")}
              title="Advanced PYQs done"
            />
          </div>

          {hasTopics && topicsOpen && (
            <ul
              className="mt-3 mb-1 space-y-1.5 pl-1"
              style={{ borderLeft: `1px solid ${accent}33`, paddingLeft: 14 }}
            >
              {def.topics.map((t, i) => (
                <li
                  key={i}
                  className="text-[13px] leading-relaxed"
                  style={{ color: "rgba(232,230,225,0.6)" }}
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Confidence control */}
        <div className="flex items-center gap-2 shrink-0 pt-0.5">
          <input
            type="range"
            min="0"
            max="10"
            value={chapter.confidence}
            onChange={(e) => onConfidence(parseInt(e.target.value))}
            className="w-20 md:w-28"
            style={{ accentColor: confColor }}
            aria-label={`Confidence for ${def.name}`}
          />
          <div
            className="mono text-[11px] w-10 text-right"
            style={{
              color:
                chapter.confidence > 0 ? confColor : "rgba(232,230,225,0.3)",
            }}
          >
            {chapter.confidence > 0 ? `${chapter.confidence}/10` : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== CHAPTERS ====================
function ChaptersView({
  chapters,
  onToggle,
  onConfidence,
  onMarkRevised,
  onSetTracker,
}) {
  const [filterSubject, setFilterSubject] = useState("All");
  const [filterStatus, setFilterStatus] = useState("all"); // all | done | todo | revise
  const [search, setSearch] = useState("");
  const tooltip = useFormulaTooltip();

  const subjects =
    filterSubject === "All" ? Object.keys(SYLLABUS) : [filterSubject];

  return (
    <div className="fade-in">
      <div className="mb-8">
        <div
          className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: "rgba(232,230,225,0.45)" }}
        >
          Syllabus · JEE Main 2026
        </div>
        <h1
          className="text-5xl md:text-6xl font-light"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Chapters<span style={{ color: "#a8c686" }}>.</span>
        </h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["All", "Physics", "Chemistry", "Math"].map((s) => (
          <button
            key={s}
            onClick={() => setFilterSubject(s)}
            className="px-4 py-2 rounded-full mono text-[11px] uppercase tracking-[0.18em] transition-all"
            style={{
              background:
                filterSubject === s
                  ? "rgba(232,168,124,0.12)"
                  : "rgba(232,230,225,0.03)",
              color:
                filterSubject === s ? "#e8a87c" : "rgba(232,230,225,0.6)",
              border: `1px solid ${
                filterSubject === s
                  ? "rgba(232,168,124,0.3)"
                  : "rgba(232,230,225,0.08)"
              }`,
            }}
          >
            {s}
          </button>
        ))}
        <div className="w-px mx-1" style={{ background: "rgba(232,230,225,0.1)" }} />
        {[
          { k: "all", l: "All" },
          { k: "todo", l: "To do" },
          { k: "done", l: "Done" },
          { k: "revise", l: "Revise" },
        ].map((opt) => (
          <button
            key={opt.k}
            onClick={() => setFilterStatus(opt.k)}
            className="px-4 py-2 rounded-full mono text-[11px] uppercase tracking-[0.18em] transition-all"
            style={{
              background:
                filterStatus === opt.k
                  ? "rgba(168,198,134,0.12)"
                  : "rgba(232,230,225,0.03)",
              color:
                filterStatus === opt.k
                  ? "#a8c686"
                  : "rgba(232,230,225,0.6)",
              border: `1px solid ${
                filterStatus === opt.k
                  ? "rgba(168,198,134,0.3)"
                  : "rgba(232,230,225,0.08)"
              }`,
            }}
          >
            {opt.l}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search chapter…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-8 px-4 py-3 rounded-sm bg-transparent outline-none italic"
        style={{
          border: "1px solid rgba(232,230,225,0.1)",
          color: "#e8e6e1",
          fontFamily: "'Fraunces', serif",
        }}
      />

      <div className="space-y-10">
        {subjects.map((subject) => {
          const list = (chapters[subject] || []).filter((c) => {
            if (filterStatus === "done" && !c.done) return false;
            if (filterStatus === "todo" && c.done) return false;
            if (filterStatus === "revise" && !needsRevision(c)) return false;
            if (
              search &&
              !c.name.toLowerCase().includes(search.toLowerCase())
            )
              return false;
            return true;
          });
          if (list.length === 0) return null;
          const meta = SUBJECT_META[subject];
          return (
            <section key={subject}>
              <div className="flex items-baseline gap-3 mb-4">
                <div
                  className="w-1 h-5"
                  style={{ background: meta.accent }}
                />
                <h2
                  className="text-2xl font-light"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {subject}
                </h2>
                <span
                  className="mono text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: "rgba(232,230,225,0.4)" }}
                >
                  {list.length} chapter{list.length === 1 ? "" : "s"}
                </span>
              </div>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: "1px solid rgba(232,230,225,0.06)" }}
              >
                {list.map((c) => {
                  const realIdx = chapters[subject].findIndex(
                    (x) => x.name === c.name
                  );
                  return (
                    <ChapterRow
                      key={c.name}
                      chapter={c}
                      accent={meta.accent}
                      onToggle={() => onToggle(subject, realIdx)}
                      onConfidence={(v) =>
                        onConfidence(subject, realIdx, v)
                      }
                      onSetTracker={(field) =>
                        onSetTracker(subject, realIdx, field)
                      }
                      onMarkRevised={() => onMarkRevised(subject, c.name)}
                      onShowFormulas={(el) =>
                        tooltip.show(c.name, meta.accent, el)
                      }
                      onHideFormulas={tooltip.hide}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Floating formula tooltip */}
      <FormulaTooltip
        chapterName={tooltip.active?.chapterName}
        accent={tooltip.active?.accent}
        visible={!!tooltip.active}
        anchorRect={tooltip.active?.rect}
      />
    </div>
  );
}

function ChapterRow({
  chapter,
  accent,
  onToggle,
  onConfidence,
  onSetTracker,
  onMarkRevised,
  onShowFormulas,
  onHideFormulas,
}) {
  const confColor = confidenceColor(chapter.confidence);
  const revisionNeeded = needsRevision(chapter);
  const fullyDone = isFullyDone(chapter);
  const showFormulasOnHover = fullyDone;
  return (
    <div
      className="flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-4 px-5 py-4 group transition-colors"
      style={{
        background: revisionNeeded
          ? "rgba(226,139,124,0.04)"
          : fullyDone
          ? "rgba(168,198,134,0.04)"
          : "transparent",
        borderBottom: "1px solid rgba(232,230,225,0.04)",
        borderLeft: revisionNeeded
          ? "2px solid rgba(226,139,124,0.5)"
          : fullyDone
          ? `2px solid ${accent}66`
          : "2px solid transparent",
      }}
    >
      <div
        className="flex-1 min-w-0 flex items-center gap-2 order-1"
        onMouseEnter={(e) =>
          showFormulasOnHover &&
          onShowFormulas &&
          onShowFormulas(e.currentTarget)
        }
        onMouseLeave={() =>
          showFormulasOnHover && onHideFormulas && onHideFormulas()
        }
      >
        <div
          className="text-[15px] truncate"
          style={{
            color: fullyDone
              ? "rgba(232,230,225,0.65)"
              : "rgba(232,230,225,0.92)",
            textDecoration: fullyDone ? "line-through" : "none",
            textDecorationColor: "rgba(232,230,225,0.35)",
          }}
        >
          {chapter.name}
        </div>
        <RevisionBadge
          chapter={chapter}
          accent={accent}
          onMarkRevised={onMarkRevised}
        />
      </div>

      {/* Tracker chips */}
      <div className="flex items-center gap-1.5 shrink-0 order-3 md:order-2 basis-full md:basis-auto">
        <TrackerChip
          label="Class"
          active={chapter.taughtInClass}
          accent={accent}
          onClick={() => onSetTracker && onSetTracker("taughtInClass")}
          title="Taught in class"
        />
        <TrackerChip
          label="Mod"
          active={chapter.moduleSolved}
          accent={accent}
          onClick={() => onSetTracker && onSetTracker("moduleSolved")}
          title="Module solved"
        />
        <TrackerChip
          label="Mains"
          active={chapter.mainsPYQ}
          accent={accent}
          onClick={() => onSetTracker && onSetTracker("mainsPYQ")}
          title="Mains PYQs done"
        />
        <TrackerChip
          label="Adv"
          active={chapter.advPYQ}
          accent={accent}
          onClick={() => onSetTracker && onSetTracker("advPYQ")}
          title="Advanced PYQs done"
        />
      </div>

      {/* Confidence */}
      <div className="flex items-center gap-3 shrink-0 order-2 md:order-3 ml-auto md:ml-0">
        <div className="hidden sm:flex items-center gap-2">
          <input
            type="range"
            min="0"
            max="10"
            value={chapter.confidence}
            onChange={(e) => onConfidence(parseInt(e.target.value))}
            className="w-20 md:w-24"
            style={{ accentColor: confColor }}
          />
        </div>
        <div
          className="mono text-[11px] w-10 text-right"
          style={{ color: chapter.confidence > 0 ? confColor : "rgba(232,230,225,0.3)" }}
        >
          {chapter.confidence > 0 ? `${chapter.confidence}/10` : "—"}
        </div>
      </div>
    </div>
  );
}

function TrackerChip({ label, active, accent, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="px-2 py-1 rounded-sm mono text-[9px] uppercase tracking-[0.18em] transition-all"
      style={{
        background: active ? accent : "transparent",
        color: active ? "#0a0b0d" : "rgba(232,230,225,0.5)",
        border: `1px solid ${active ? accent : "rgba(232,230,225,0.15)"}`,
        fontWeight: active ? 600 : 400,
      }}
    >
      {label}
    </button>
  );
}

// ==================== HEATMAP ====================
function HeatmapView({ chapters }) {
  return (
    <div className="fade-in">
      <div className="mb-10">
        <div
          className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: "rgba(232,230,225,0.45)" }}
        >
          Confidence heatmap
        </div>
        <h1
          className="text-5xl md:text-6xl font-light"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Where you stand<span style={{ color: "#e28b7c" }}>.</span>
        </h1>
        <p
          className="mt-3 text-[15px] italic max-w-lg"
          style={{ color: "rgba(232,230,225,0.55)" }}
        >
          Red (1–3) is unfamiliar, yellow (4–7) is shaky, green (8–10) is solid.
          Grey means you haven't rated it yet.
        </p>
      </div>

      <Legend />

      <div className="space-y-10 mt-8">
        {Object.entries(chapters).map(([subject, list]) => {
          const meta = SUBJECT_META[subject];
          return (
            <section key={subject}>
              <div className="flex items-baseline gap-3 mb-4">
                <div className="w-1 h-5" style={{ background: meta.accent }} />
                <h2
                  className="text-2xl font-light"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {subject}
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {list.map((c) => (
                  <HeatCell key={c.name} chapter={c} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function HeatCell({ chapter }) {
  const color = confidenceColor(chapter.confidence);
  const rated = chapter.confidence > 0;
  return (
    <div
      className="relative p-3 rounded-sm overflow-hidden"
      style={{
        background: rated
          ? `linear-gradient(135deg, ${color}22 0%, ${color}08 100%)`
          : "rgba(232,230,225,0.03)",
        border: `1px solid ${rated ? color + "44" : "rgba(232,230,225,0.08)"}`,
        minHeight: "76px",
      }}
    >
      <div
        className="text-[12px] leading-tight mb-2 pr-6"
        style={{ color: "rgba(232,230,225,0.88)" }}
      >
        {chapter.name}
      </div>
      <div className="flex items-baseline gap-1">
        <span
          className="mono text-base font-medium"
          style={{ color: rated ? color : "rgba(232,230,225,0.25)" }}
        >
          {rated ? chapter.confidence : "—"}
        </span>
        {rated && (
          <span
            className="mono text-[10px]"
            style={{ color: "rgba(232,230,225,0.35)" }}
          >
            /10
          </span>
        )}
      </div>
      {chapter.done && (
        <div
          className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
          style={{ background: "#a8c686" }}
          title="Completed"
        />
      )}
    </div>
  );
}

function Legend() {
  const items = [
    { label: "Low · 1–3", color: "#e28b7c" },
    { label: "Medium · 4–7", color: "#e8c87c" },
    { label: "High · 8–10", color: "#a8c686" },
    { label: "Unrated", color: "rgba(232,230,225,0.3)" },
  ];
  return (
    <div className="flex flex-wrap gap-4">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-sm"
            style={{
              background: it.color,
              boxShadow: `0 0 8px ${it.color}55`,
            }}
          />
          <span
            className="mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ==================== MOCK TESTS ====================
// JEE Main default per-subject marks: 25 × 4 = 100. User can override per test.
const DEFAULT_MAX_PER_SUBJECT = 100;

// Back-compat helper — older saved tests don't have maxPerSubject.
function testMax(t) {
  return t.maxPerSubject || DEFAULT_MAX_PER_SUBJECT;
}

// ---------- Image compression ----------
// Resize to max 1200px, JPEG quality 0.7, return data URL.
// Keeps photos small enough to fit in localStorage (~100-200KB).
async function compressImage(file, maxDim = 1200, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = maxDim / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ---------- OCR with Tesseract.js ----------
// Dynamically imported on first use so the ~15MB engine doesn't bloat initial
// page load. Returns the raw recognized text.
let _tesseractPromise = null;
async function loadTesseract() {
  if (!_tesseractPromise) {
    _tesseractPromise = import(
      /* @vite-ignore */ "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/+esm"
    );
  }
  return _tesseractPromise;
}

async function runOCR(imageDataURL, onProgress) {
  const Tesseract = await loadTesseract();
  const { data } = await Tesseract.recognize(imageDataURL, "eng", {
    logger: (m) => {
      if (m.status === "recognizing text" && onProgress) {
        onProgress(m.progress);
      }
    },
  });
  return data.text;
}

// ---------- Extract fields from OCR text ----------
// Best-effort parser. Returns { name, date, physics, chemistry, math, max }.
// All fields are optional — caller reviews and corrects.
function extractFieldsFromText(text) {
  const out = {
    name: null,
    date: null,
    Physics: null,
    Chemistry: null,
    Math: null,
    maxPerSubject: null,
  };
  if (!text) return out;

  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const joined = text.replace(/\s+/g, " ");

  // --- Date detection: look for common formats ---
  // 12/03/2025, 12-03-2025, 12 Mar 2025, March 12 2025, etc.
  const dateRegexes = [
    /\b(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})\b/, // 12/03/2025
    /\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{2,4})\b/i,
    /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s+(\d{2,4})\b/i,
  ];
  for (const rx of dateRegexes) {
    const m = joined.match(rx);
    if (m) {
      const parsed = new Date(m[0]);
      if (!isNaN(parsed.getTime())) {
        out.date = parsed.toISOString().slice(0, 10);
        break;
      }
      // Fallback: dd/mm/yyyy - parse manually
      if (rx === dateRegexes[0]) {
        const [, dd, mm, yyyy] = m;
        const year = yyyy.length === 2 ? "20" + yyyy : yyyy;
        const d = new Date(`${year}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`);
        if (!isNaN(d.getTime())) {
          out.date = d.toISOString().slice(0, 10);
          break;
        }
      }
    }
  }

  // --- Test name detection: look for lines mentioning common coaching or
  // test keywords. Grab the most "title-like" match. ---
  const namePatterns = [
    /\b(AITS|Part\s*Test|Full\s*Test|Mock\s*Test|JEE\s*Main|JEE\s*Advanced|Open\s*Test|AIATS|AIOT|AITO)\b[^\n]{0,60}/i,
    /\b(FIITJEE|Allen|Aakash|Resonance|Vibrant|Bansal|Narayana|Pace|Motion)\b[^\n]{0,60}/i,
  ];
  for (const rx of namePatterns) {
    const m = joined.match(rx);
    if (m) {
      out.name = m[0].trim().replace(/\s{2,}/g, " ").slice(0, 80);
      break;
    }
  }

  // --- Subject scores: look for lines containing subject name + a number.
  // Patterns we look for:
  //   "Physics: 82"
  //   "Physics 82 / 100"
  //   "Physics 82 of 100"
  //   "PHY  82  100"
  // Also captures max marks when present. ---
  const subjectAliases = {
    Physics: ["physics", "phy"],
    Chemistry: ["chemistry", "chem"],
    Math: ["math", "mathematics", "maths", "mat"],
  };

  const scoresCollected = {};
  const maxesCollected = [];

  for (const [subject, aliases] of Object.entries(subjectAliases)) {
    for (const alias of aliases) {
      // Look for: ALIAS (anything short) NUMBER (anything) MAX?
      // The regex allows a flexible separator between the name and the first number.
      const rx = new RegExp(
        `\\b${alias}\\b[^\\d\\n-]{0,20}(-?\\d{1,3}(?:\\.\\d+)?)(?:\\s*(?:\\/|of|out of|\\|)\\s*(\\d{2,3}))?`,
        "i"
      );
      const m = joined.match(rx);
      if (m) {
        const score = parseFloat(m[1]);
        // Sanity range: -100 to 300 (some tests have high caps)
        if (score >= -100 && score <= 300) {
          scoresCollected[subject] = score;
        }
        if (m[2]) {
          const mx = parseFloat(m[2]);
          if (mx >= 25 && mx <= 300) maxesCollected.push(mx);
        }
        break;
      }
    }
  }

  out.Physics = scoresCollected.Physics ?? null;
  out.Chemistry = scoresCollected.Chemistry ?? null;
  out.Math = scoresCollected.Math ?? null;

  // --- Max per subject: if we captured any, use the most common one.
  // Also try standalone patterns like "Max Marks: 100" or "Maximum: 100". ---
  if (maxesCollected.length > 0) {
    // Pick the most frequent
    const freq = {};
    maxesCollected.forEach((m) => (freq[m] = (freq[m] || 0) + 1));
    out.maxPerSubject = parseFloat(
      Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0]
    );
  } else {
    const mxMatch = joined.match(
      /\b(?:max(?:imum)?\s*marks?|per\s*subject)\s*[:\-]?\s*(\d{2,3})\b/i
    );
    if (mxMatch) {
      const mx = parseFloat(mxMatch[1]);
      if (mx >= 25 && mx <= 300) out.maxPerSubject = mx;
    }
  }

  return out;
}

function MockTestsView({ mockTests, setMockTests }) {
  // Input state for a new mock test entry
  const todayISO = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    name: "",
    date: todayISO,
    maxPerSubject: String(DEFAULT_MAX_PER_SUBJECT),
    Physics: "",
    Chemistry: "",
    Math: "",
    photo: null, // compressed data URL
  });
  const [error, setError] = useState("");

  // OCR state
  const [ocrStatus, setOcrStatus] = useState("idle"); // idle | processing | done | error
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrError, setOcrError] = useState("");
  // Which fields were auto-filled by OCR (so we can show them as "suggested")
  const [suggested, setSuggested] = useState({});

  // Edit state — id of the test currently being edited, null if none
  const [editingId, setEditingId] = useState(null);
  // Photo preview state — id of the test whose photo is open, null if none
  const [viewingPhotoId, setViewingPhotoId] = useState(null);

  const parsedMax = Math.max(
    1,
    parseFloat(form.maxPerSubject) || DEFAULT_MAX_PER_SUBJECT
  );
  const parsed = {
    Physics: parseFloat(form.Physics),
    Chemistry: parseFloat(form.Chemistry),
    Math: parseFloat(form.Math),
  };

  const validate = () => {
    const vals = [parsed.Physics, parsed.Chemistry, parsed.Math];
    if (vals.some((v) => isNaN(v))) {
      return "Enter scores for all three subjects.";
    }
    if (vals.some((v) => v > parsedMax)) {
      return `Scores can't exceed the per-subject max of ${parsedMax}.`;
    }
    if (vals.some((v) => v < -parsedMax)) {
      return `Scores can't go below -${parsedMax}.`;
    }
    return "";
  };

  const addTest = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    const entry = {
      id: `${Date.now()}`,
      name: form.name.trim() || `Mock ${mockTests.length + 1}`,
      date: form.date,
      maxPerSubject: parsedMax,
      Physics: parsed.Physics,
      Chemistry: parsed.Chemistry,
      Math: parsed.Math,
      photo: form.photo || null,
    };
    setMockTests((prev) => [entry, ...prev]);
    setForm({
      name: "",
      date: todayISO,
      maxPerSubject: String(parsedMax),
      Physics: "",
      Chemistry: "",
      Math: "",
      photo: null,
    });
    setSuggested({});
    setOcrStatus("idle");
  };

  const deleteTest = (id) => {
    if (editingId === id) setEditingId(null);
    if (viewingPhotoId === id) setViewingPhotoId(null);
    setMockTests((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTest = (id, updatedFields) => {
    setMockTests((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  };

  // ---------- OCR handler ----------
  const handlePhotoUpload = async (file) => {
    if (!file) return;
    setOcrError("");
    setOcrStatus("processing");
    setOcrProgress(0);

    try {
      // 1. Compress first (smaller = faster OCR, fits in localStorage)
      const compressed = await compressImage(file);
      setForm((p) => ({ ...p, photo: compressed }));

      // 2. Run OCR on the compressed image
      const text = await runOCR(compressed, (p) => setOcrProgress(p));

      // 3. Extract fields
      const fields = extractFieldsFromText(text);

      // 4. Fill in form fields that were found, mark them as suggested
      const nextSuggested = {};
      setForm((prev) => {
        const next = { ...prev };
        if (fields.name && !prev.name) {
          next.name = fields.name;
          nextSuggested.name = true;
        }
        if (fields.date) {
          next.date = fields.date;
          nextSuggested.date = true;
        }
        if (fields.maxPerSubject) {
          next.maxPerSubject = String(fields.maxPerSubject);
          nextSuggested.maxPerSubject = true;
        }
        ["Physics", "Chemistry", "Math"].forEach((s) => {
          if (fields[s] !== null && !prev[s]) {
            next[s] = String(fields[s]);
            nextSuggested[s] = true;
          }
        });
        return next;
      });
      setSuggested(nextSuggested);
      setOcrStatus("done");
    } catch (e) {
      console.error("OCR error:", e);
      setOcrError(
        e?.message?.includes("fetch")
          ? "Couldn't load the OCR engine. Check your internet connection."
          : "OCR failed. You can still fill the fields manually while looking at the photo."
      );
      setOcrStatus("error");
    }
  };

  const clearPhoto = () => {
    setForm((p) => ({ ...p, photo: null }));
    setSuggested({});
    setOcrStatus("idle");
    setOcrError("");
  };

  // ---------- Analytics (normalized to percentages) ----------
  // Because tests can have different maxes, comparing raw marks across tests
  // isn't apples-to-apples. We compute averages in PERCENT, and show both
  // the % and the raw-mark total in the UI.
  const analytics = useMemo(() => {
    if (mockTests.length === 0) return null;

    const pct = (t, s) => (t[s] / testMax(t)) * 100;

    const avgPct = {
      Physics:
        mockTests.reduce((a, t) => a + pct(t, "Physics"), 0) / mockTests.length,
      Chemistry:
        mockTests.reduce((a, t) => a + pct(t, "Chemistry"), 0) /
        mockTests.length,
      Math:
        mockTests.reduce((a, t) => a + pct(t, "Math"), 0) / mockTests.length,
    };

    const latest = mockTests[0];
    const latestPct = {
      Physics: pct(latest, "Physics"),
      Chemistry: pct(latest, "Chemistry"),
      Math: pct(latest, "Math"),
    };

    const bestPct = {
      Physics: Math.max(...mockTests.map((t) => pct(t, "Physics"))),
      Chemistry: Math.max(...mockTests.map((t) => pct(t, "Chemistry"))),
      Math: Math.max(...mockTests.map((t) => pct(t, "Math"))),
    };

    // Average raw marks for the "Averages" card (informational only —
    // only comparable if tests have the same max, but still useful signal).
    const avgMarks = {
      Physics:
        mockTests.reduce((a, t) => a + t.Physics, 0) / mockTests.length,
      Chemistry:
        mockTests.reduce((a, t) => a + t.Chemistry, 0) / mockTests.length,
      Math: mockTests.reduce((a, t) => a + t.Math, 0) / mockTests.length,
    };
    const bestMarks = {
      Physics: Math.max(...mockTests.map((t) => t.Physics)),
      Chemistry: Math.max(...mockTests.map((t) => t.Chemistry)),
      Math: Math.max(...mockTests.map((t) => t.Math)),
    };

    const sortedByAvg = Object.entries(avgPct).sort((a, b) => b[1] - a[1]);
    const strongest = sortedByAvg[0];
    const weakest = sortedByAvg[sortedByAvg.length - 1];

    // If all tests share one max, show the friendly total; otherwise, "mixed"
    const allSameMax = mockTests.every(
      (t) => testMax(t) === testMax(mockTests[0])
    );
    const commonMax = allSameMax ? testMax(mockTests[0]) : null;

    return {
      avgPct,
      latestPct,
      bestPct,
      avgMarks,
      bestMarks,
      strongest,
      weakest,
      commonMax,
    };
  }, [mockTests]);

  // Radar data — always in %, so mixed-max tests are meaningfully comparable.
  const radarData = useMemo(() => {
    if (!analytics) return [];
    return ["Physics", "Chemistry", "Math"].map((s) => ({
      subject: s,
      Average: +analytics.avgPct[s].toFixed(1),
      Latest: +analytics.latestPct[s].toFixed(1),
      fullMark: 100,
    }));
  }, [analytics]);

  return (
    <div className="fade-in">
      <div className="mb-10">
        <div
          className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: "rgba(232,230,225,0.45)" }}
        >
          Performance analytics
        </div>
        <h1
          className="text-5xl md:text-6xl font-light"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Mock tests<span style={{ color: "#c6a0dc" }}>.</span>
        </h1>
        <p
          className="mt-3 text-[15px] italic max-w-lg"
          style={{ color: "rgba(232,230,225,0.55)" }}
        >
          Log your section-wise scores after every mock. Set the per-subject
          max for each test — averages and the radar are computed in percent
          so different test sizes compare fairly.
        </p>
      </div>

      {/* Input form */}
      <div
        className="p-6 md:p-7 rounded-sm mb-8"
        style={{
          background: "rgba(232,230,225,0.02)",
          border: "1px solid rgba(232,230,225,0.08)",
        }}
      >
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Plus size={14} strokeWidth={1.5} style={{ color: "#c6a0dc" }} />
            <div
              className="mono text-[10px] uppercase tracking-[0.22em]"
              style={{ color: "rgba(232,230,225,0.5)" }}
            >
              Log a new mock
            </div>
          </div>

          {/* Upload photo button */}
          {!form.photo && (
            <label
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mono text-[10px] uppercase tracking-[0.2em] cursor-pointer transition-all"
              style={{
                background: "rgba(198,160,220,0.08)",
                border: "1px solid rgba(198,160,220,0.3)",
                color: "#c6a0dc",
              }}
            >
              <Upload size={11} strokeWidth={1.5} />
              Upload score photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
              />
            </label>
          )}
        </div>

        {/* Photo + OCR result panel */}
        {form.photo && (
          <div
            className="mb-5 p-3 rounded-sm flex gap-4 flex-wrap md:flex-nowrap"
            style={{
              background: "rgba(198,160,220,0.04)",
              border: "1px solid rgba(198,160,220,0.2)",
            }}
          >
            <div
              className="relative shrink-0 rounded-sm overflow-hidden"
              style={{ width: 140, height: 180 }}
            >
              <img
                src={form.photo}
                alt="Uploaded score report"
                className="w-full h-full object-cover"
              />
              <button
                onClick={clearPhoto}
                className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(10,11,13,0.85)",
                  color: "rgba(232,230,225,0.85)",
                }}
                title="Remove photo"
              >
                <X size={12} strokeWidth={2} />
              </button>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              {ocrStatus === "processing" && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <Loader
                      size={13}
                      strokeWidth={1.5}
                      style={{ color: "#c6a0dc" }}
                      className="animate-spin"
                    />
                    <span
                      className="mono text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: "#c6a0dc" }}
                    >
                      Reading the photo…
                    </span>
                  </div>
                  <div
                    className="h-[3px] w-full rounded-full mb-2"
                    style={{ background: "rgba(232,230,225,0.08)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.max(5, ocrProgress * 100)}%`,
                        background: "#c6a0dc",
                      }}
                    />
                  </div>
                  <div
                    className="text-[12px] italic"
                    style={{ color: "rgba(232,230,225,0.5)" }}
                  >
                    First run downloads the OCR engine (~15MB). Future uploads
                    will be faster.
                  </div>
                </>
              )}
              {ocrStatus === "done" && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles
                      size={13}
                      strokeWidth={1.5}
                      style={{ color: "#c6a0dc" }}
                    />
                    <span
                      className="mono text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: "#c6a0dc" }}
                    >
                      Suggested values filled in
                    </span>
                  </div>
                  <div
                    className="text-[13px] italic"
                    style={{ color: "rgba(232,230,225,0.65)" }}
                  >
                    Review every field below — OCR guesses are often wrong,
                    especially on coloured backgrounds and negative marks.
                    Fields in lavender are suggestions.
                  </div>
                </>
              )}
              {ocrStatus === "error" && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle
                      size={13}
                      strokeWidth={1.5}
                      style={{ color: "#e28b7c" }}
                    />
                    <span
                      className="mono text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: "#e28b7c" }}
                    >
                      OCR didn't work
                    </span>
                  </div>
                  <div
                    className="text-[13px] italic"
                    style={{ color: "rgba(232,230,225,0.6)" }}
                  >
                    {ocrError || "Fill in the fields manually."}
                  </div>
                </>
              )}
              {ocrStatus === "idle" && (
                <div
                  className="text-[13px] italic"
                  style={{ color: "rgba(232,230,225,0.6)" }}
                >
                  Photo attached. Fill in the fields below.
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <div className="col-span-2 md:col-span-2">
            <Label>Test name{suggested.name && <SuggestedDot />}</Label>
            <input
              type="text"
              placeholder="e.g. FIITJEE AITS Part Test 3"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }));
                if (suggested.name) setSuggested((s) => ({ ...s, name: false }));
              }}
              className="w-full px-3 py-2.5 bg-transparent outline-none rounded-sm"
              style={{
                border: `1px solid ${
                  suggested.name ? "rgba(198,160,220,0.45)" : "rgba(232,230,225,0.12)"
                }`,
                color: suggested.name ? "#c6a0dc" : "#e8e6e1",
                fontFamily: "'Fraunces', serif",
                fontSize: "15px",
              }}
            />
          </div>
          <div>
            <Label>Date{suggested.date && <SuggestedDot />}</Label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => {
                setForm((p) => ({ ...p, date: e.target.value }));
                if (suggested.date) setSuggested((s) => ({ ...s, date: false }));
              }}
              className="w-full px-3 py-2.5 bg-transparent outline-none rounded-sm mono text-[13px]"
              style={{
                border: `1px solid ${
                  suggested.date ? "rgba(198,160,220,0.45)" : "rgba(232,230,225,0.12)"
                }`,
                color: suggested.date ? "#c6a0dc" : "#e8e6e1",
                colorScheme: "dark",
              }}
            />
          </div>
          <div>
            <Label>
              Max / subject{suggested.maxPerSubject && <SuggestedDot />}
            </Label>
            <input
              type="number"
              min="1"
              placeholder="100"
              value={form.maxPerSubject}
              onChange={(e) => {
                setForm((p) => ({ ...p, maxPerSubject: e.target.value }));
                if (suggested.maxPerSubject)
                  setSuggested((s) => ({ ...s, maxPerSubject: false }));
              }}
              className="w-full px-3 py-2.5 bg-transparent outline-none rounded-sm mono text-[14px]"
              style={{
                border: "1px solid rgba(198,160,220,0.35)",
                color: "#c6a0dc",
                background: "rgba(198,160,220,0.04)",
              }}
              title="Maximum marks per subject for this particular mock"
            />
          </div>
          <div className="col-span-2 md:col-span-2 flex items-end">
            <div
              className="w-full text-right mono text-[11px]"
              style={{ color: "rgba(232,230,225,0.45)" }}
            >
              Total ceiling
              <div
                className="text-2xl font-light mt-1"
                style={{ color: "#c6a0dc" }}
              >
                {(parsedMax * 3).toFixed(0)}
              </div>
            </div>
          </div>

          {["Physics", "Chemistry", "Math"].map((s) => (
            <div className="col-span-2" key={s}>
              <ScoreInput
                subject={s}
                value={form[s]}
                max={parsedMax}
                isSuggested={!!suggested[s]}
                onChange={(v) => {
                  setForm((p) => ({ ...p, [s]: v }));
                  if (suggested[s])
                    setSuggested((sug) => ({ ...sug, [s]: false }));
                }}
              />
            </div>
          ))}
        </div>

        {/* Running total preview */}
        {(form.Physics || form.Chemistry || form.Math) && (
          <div
            className="mt-4 pt-4 flex items-baseline gap-3"
            style={{ borderTop: "1px dashed rgba(232,230,225,0.08)" }}
          >
            <span
              className="mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: "rgba(232,230,225,0.45)" }}
            >
              Running total
            </span>
            <span
              className="text-2xl font-light mono"
              style={{ color: "#c6a0dc" }}
            >
              {(
                (isNaN(parsed.Physics) ? 0 : parsed.Physics) +
                (isNaN(parsed.Chemistry) ? 0 : parsed.Chemistry) +
                (isNaN(parsed.Math) ? 0 : parsed.Math)
              ).toFixed(0)}
            </span>
            <span
              className="mono text-[12px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              / {(parsedMax * 3).toFixed(0)}
            </span>
          </div>
        )}

        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={addTest}
            className="px-6 py-2.5 rounded-sm mono text-[11px] uppercase tracking-[0.22em]"
            style={{ background: "#c6a0dc", color: "#0a0b0d" }}
          >
            Add test
          </button>
          {error && (
            <span
              className="text-[13px] italic"
              style={{ color: "#e28b7c" }}
            >
              {error}
            </span>
          )}
        </div>
      </div>

      {/* Analytics area */}
      {!analytics ? (
        <EmptyMocksState />
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-3">
              <RadarCard data={radarData} />
            </div>
            <div className="lg:col-span-2 space-y-4">
              <StrongestWeakestCard
                strongest={analytics.strongest}
                weakest={analytics.weakest}
              />
              <AverageBreakdownCard
                avgPct={analytics.avgPct}
                avgMarks={analytics.avgMarks}
                bestMarks={analytics.bestMarks}
                commonMax={analytics.commonMax}
                count={mockTests.length}
              />
            </div>
          </div>

          <HistoryTable
            mockTests={mockTests}
            onDelete={deleteTest}
            onUpdate={updateTest}
            editingId={editingId}
            setEditingId={setEditingId}
            onViewPhoto={setViewingPhotoId}
          />

          {/* Full-screen photo preview */}
          {viewingPhotoId && (
            <PhotoPreviewModal
              test={mockTests.find((t) => t.id === viewingPhotoId)}
              onClose={() => setViewingPhotoId(null)}
            />
          )}
        </>
      )}
    </div>
  );
}

function Label({ children }) {
  return (
    <div
      className="mono text-[10px] uppercase tracking-[0.2em] mb-1.5"
      style={{ color: "rgba(232,230,225,0.5)" }}
    >
      {children}
    </div>
  );
}

// Tiny lavender dot shown next to labels of OCR-suggested fields.
function SuggestedDot() {
  return (
    <span
      className="inline-block align-middle ml-1.5"
      style={{
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: "#c6a0dc",
        boxShadow: "0 0 5px #c6a0dc",
      }}
      title="Suggested by OCR — please verify"
    />
  );
}

function ScoreInput({ subject, value, max, onChange, isSuggested }) {
  const meta = SUBJECT_META[subject];
  const Icon = meta.icon;
  const maxDisplay = max || DEFAULT_MAX_PER_SUBJECT;
  const borderColor = isSuggested
    ? "rgba(198,160,220,0.45)"
    : value
    ? meta.accent + "55"
    : "rgba(232,230,225,0.12)";
  const textColor = isSuggested ? "#c6a0dc" : "#e8e6e1";
  return (
    <div>
      <Label>
        <span className="inline-flex items-center gap-1.5">
          <Icon
            size={10}
            strokeWidth={1.5}
            style={{ color: meta.accent }}
          />
          {subject} · /{maxDisplay}
          {isSuggested && <SuggestedDot />}
        </span>
      </Label>
      <input
        type="number"
        min={-maxDisplay}
        max={maxDisplay}
        placeholder="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 bg-transparent outline-none rounded-sm mono text-[15px]"
        style={{
          border: `1px solid ${borderColor}`,
          color: textColor,
        }}
      />
    </div>
  );
}

function EmptyMocksState() {
  return (
    <div
      className="p-10 text-center rounded-sm"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px dashed rgba(232,230,225,0.1)",
      }}
    >
      <BarChart3
        size={32}
        strokeWidth={1}
        className="mx-auto mb-4"
        style={{ color: "rgba(232,230,225,0.35)" }}
      />
      <div
        className="text-2xl font-light italic mb-1"
        style={{
          fontFamily: "'Fraunces', serif",
          color: "rgba(232,230,225,0.75)",
        }}
      >
        No mock tests logged yet.
      </div>
      <div
        className="text-[14px]"
        style={{ color: "rgba(232,230,225,0.45)" }}
      >
        Add your first test above to unlock the radar chart and trends.
      </div>
    </div>
  );
}

// ---------- Radar chart card ----------
function RadarCard({ data }) {
  return (
    <div
      className="p-6 md:p-7 rounded-sm h-full relative overflow-hidden"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <BarChart3 size={14} strokeWidth={1.5} style={{ color: "#c6a0dc" }} />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          Subject radar
        </div>
      </div>
      <div
        className="text-[13px] italic mb-4"
        style={{ color: "rgba(232,230,225,0.5)" }}
      >
        Latest attempt vs. your average, in percent of each test's max.
      </div>

      <div style={{ width: "100%", height: 340 }}>
        <ResponsiveContainer>
          <RadarChart
            cx="50%"
            cy="50%"
            outerRadius="72%"
            data={data}
          >
            <PolarGrid
              stroke="rgba(232,230,225,0.12)"
              gridType="polygon"
            />
            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: "rgba(232,230,225,0.75)",
                fontSize: 13,
                fontFamily: "'Fraunces', serif",
              }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{
                fill: "rgba(232,230,225,0.35)",
                fontSize: 10,
                fontFamily: "monospace",
              }}
              stroke="rgba(232,230,225,0.1)"
              tickCount={6}
              tickFormatter={(v) => `${v}%`}
            />
            <Radar
              name="Average"
              dataKey="Average"
              stroke="#e8a87c"
              strokeWidth={1.5}
              fill="#e8a87c"
              fillOpacity={0.15}
              dot={{ r: 3, fill: "#e8a87c" }}
            />
            <Radar
              name="Latest"
              dataKey="Latest"
              stroke="#c6a0dc"
              strokeWidth={2}
              fill="#c6a0dc"
              fillOpacity={0.25}
              dot={{ r: 4, fill: "#c6a0dc" }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-6 mt-2">
        <LegendSwatch color="#c6a0dc" label="Latest" />
        <LegendSwatch color="#e8a87c" label="Average" />
      </div>
    </div>
  );
}

function LegendSwatch({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-3 h-3 rounded-full"
        style={{
          background: color,
          boxShadow: `0 0 8px ${color}66`,
        }}
      />
      <span
        className="mono text-[10px] uppercase tracking-[0.2em]"
        style={{ color: "rgba(232,230,225,0.65)" }}
      >
        {label}
      </span>
    </div>
  );
}

// ---------- Strongest / Weakest card ----------
function StrongestWeakestCard({ strongest, weakest }) {
  const [strongSubject, strongScore] = strongest;
  const [weakSubject, weakScore] = weakest;
  const strongMeta = SUBJECT_META[strongSubject];
  const weakMeta = SUBJECT_META[weakSubject];
  return (
    <div
      className="p-6 rounded-sm"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Target size={14} strokeWidth={1.5} style={{ color: "#a8c686" }} />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          At a glance
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          <Trophy
            size={12}
            strokeWidth={1.5}
            style={{ color: strongMeta.accent }}
          />
          <span
            className="mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            Strongest
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span
            className="text-2xl font-light italic"
            style={{
              fontFamily: "'Fraunces', serif",
              color: strongMeta.accent,
            }}
          >
            {strongSubject}
          </span>
          <span className="mono text-[15px]" style={{ color: "#e8e6e1" }}>
            {strongScore.toFixed(1)}
            <span
              className="text-[11px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              %
            </span>
          </span>
        </div>
      </div>

      <div
        className="pt-5"
        style={{ borderTop: "1px solid rgba(232,230,225,0.06)" }}
      >
        <div className="flex items-center gap-2 mb-1">
          <AlertTriangle
            size={12}
            strokeWidth={1.5}
            style={{ color: "#e28b7c" }}
          />
          <span
            className="mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(232,230,225,0.55)" }}
          >
            Needs work
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span
            className="text-2xl font-light italic"
            style={{
              fontFamily: "'Fraunces', serif",
              color: weakMeta.accent,
            }}
          >
            {weakSubject}
          </span>
          <span className="mono text-[15px]" style={{ color: "#e8e6e1" }}>
            {weakScore.toFixed(1)}
            <span
              className="text-[11px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              %
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

function AverageBreakdownCard({ avgPct, avgMarks, bestMarks, commonMax, count }) {
  const totalMarks =
    avgMarks.Physics + avgMarks.Chemistry + avgMarks.Math;
  const totalPct =
    (avgPct.Physics + avgPct.Chemistry + avgPct.Math) / 3;
  return (
    <div
      className="p-6 rounded-sm"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp
            size={14}
            strokeWidth={1.5}
            style={{ color: "#e8a87c" }}
          />
          <div
            className="mono text-[10px] uppercase tracking-[0.22em]"
            style={{ color: "rgba(232,230,225,0.5)" }}
          >
            Averages · {count} test{count === 1 ? "" : "s"}
          </div>
        </div>
        <div className="text-right">
          <div
            className="mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: "rgba(232,230,225,0.4)" }}
          >
            Avg total
          </div>
          <div className="mono text-[15px]" style={{ color: "#e8a87c" }}>
            {totalPct.toFixed(1)}
            <span
              className="text-[11px]"
              style={{ color: "rgba(232,230,225,0.4)" }}
            >
              %
            </span>
            {commonMax !== null && (
              <span
                className="text-[11px] ml-2"
                style={{ color: "rgba(232,230,225,0.4)" }}
              >
                ({totalMarks.toFixed(0)} / {commonMax * 3})
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {["Physics", "Chemistry", "Math"].map((s) => {
          const meta = SUBJECT_META[s];
          const pct = avgPct[s];
          return (
            <div key={s}>
              <div className="flex items-baseline justify-between mb-1">
                <span
                  className="text-[14px]"
                  style={{
                    color: "rgba(232,230,225,0.8)",
                    fontFamily: "'Fraunces', serif",
                  }}
                >
                  {s}
                </span>
                <span className="mono text-[12px]">
                  <span style={{ color: meta.accent }}>
                    {pct.toFixed(1)}%
                  </span>
                  <span style={{ color: "rgba(232,230,225,0.3)" }}>
                    {" "}
                    · best {bestMarks[s]}
                  </span>
                </span>
              </div>
              <div
                className="h-[3px] w-full rounded-full"
                style={{ background: "rgba(232,230,225,0.08)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(0, pct)}%`,
                    background: meta.accent,
                    boxShadow: `0 0 8px ${meta.accent}55`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {commonMax === null && (
        <div
          className="mt-4 pt-3 text-[11px] italic"
          style={{
            color: "rgba(232,230,225,0.45)",
            borderTop: "1px dashed rgba(232,230,225,0.08)",
          }}
        >
          Tests have mixed maxes — averages shown in percent.
        </div>
      )}
    </div>
  );
}

// ---------- History table ----------
function HistoryTable({
  mockTests,
  onDelete,
  onUpdate,
  editingId,
  setEditingId,
  onViewPhoto,
}) {
  return (
    <div
      className="rounded-sm overflow-hidden"
      style={{
        background: "rgba(232,230,225,0.02)",
        border: "1px solid rgba(232,230,225,0.08)",
      }}
    >
      <div
        className="flex items-center gap-2 px-6 py-4"
        style={{ borderBottom: "1px solid rgba(232,230,225,0.06)" }}
      >
        <Clock size={14} strokeWidth={1.5} style={{ color: "#c6a0dc" }} />
        <div
          className="mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "rgba(232,230,225,0.5)" }}
        >
          History · newest first · click pencil to edit
        </div>
      </div>

      <div className="overflow-x-auto scroll-thin">
        <table className="w-full text-left" style={{ minWidth: 720 }}>
          <thead>
            <tr
              style={{
                borderBottom: "1px solid rgba(232,230,225,0.06)",
              }}
            >
              {["", "Test", "Date", "Phy", "Chem", "Math", "Total", ""].map(
                (h, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 mono text-[10px] uppercase tracking-[0.2em] font-normal"
                    style={{
                      color: "rgba(232,230,225,0.45)",
                      textAlign: i >= 3 && i <= 6 ? "right" : "left",
                    }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {mockTests.map((t) =>
              editingId === t.id ? (
                <EditRow
                  key={t.id}
                  test={t}
                  onSave={(updated) => {
                    onUpdate(t.id, updated);
                    setEditingId(null);
                  }}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                <DisplayRow
                  key={t.id}
                  test={t}
                  onEdit={() => setEditingId(t.id)}
                  onDelete={() => onDelete(t.id)}
                  onViewPhoto={() => onViewPhoto(t.id)}
                />
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Row when NOT editing — the normal display view
function DisplayRow({ test: t, onEdit, onDelete, onViewPhoto }) {
  const total = t.Physics + t.Chemistry + t.Math;
  const max = testMax(t);
  const totalMax = max * 3;
  return (
    <tr
      className="group"
      style={{
        borderBottom: "1px solid rgba(232,230,225,0.04)",
      }}
    >
      {/* Photo thumbnail (or placeholder) */}
      <td className="px-4 py-3">
        {t.photo ? (
          <button
            onClick={onViewPhoto}
            className="block rounded-sm overflow-hidden transition-transform hover:scale-110"
            style={{
              width: 32,
              height: 40,
              border: "1px solid rgba(198,160,220,0.3)",
            }}
            title="Click to view full photo"
          >
            <img
              src={t.photo}
              alt=""
              className="w-full h-full object-cover"
            />
          </button>
        ) : (
          <div
            className="flex items-center justify-center rounded-sm"
            style={{
              width: 32,
              height: 40,
              border: "1px dashed rgba(232,230,225,0.1)",
              color: "rgba(232,230,225,0.2)",
            }}
            title="No photo attached"
          >
            <ImageIcon size={12} strokeWidth={1.2} />
          </div>
        )}
      </td>
      <td
        className="px-4 py-3 text-[14px]"
        style={{
          color: "rgba(232,230,225,0.92)",
          fontFamily: "'Fraunces', serif",
        }}
      >
        {t.name}
        {max !== DEFAULT_MAX_PER_SUBJECT && (
          <span
            className="ml-2 mono text-[9px] uppercase tracking-[0.16em] px-1.5 py-0.5 rounded"
            style={{
              color: "#c6a0dc",
              background: "rgba(198,160,220,0.1)",
              border: "1px solid rgba(198,160,220,0.25)",
            }}
            title={`This test had ${max} marks per subject`}
          >
            /{max}
          </span>
        )}
      </td>
      <td
        className="px-4 py-3 mono text-[12px]"
        style={{ color: "rgba(232,230,225,0.55)" }}
      >
        {new Date(t.date + "T00:00:00").toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "2-digit",
        })}
      </td>
      <ScoreCell
        value={t.Physics}
        max={max}
        accent={SUBJECT_META.Physics.accent}
      />
      <ScoreCell
        value={t.Chemistry}
        max={max}
        accent={SUBJECT_META.Chemistry.accent}
      />
      <ScoreCell
        value={t.Math}
        max={max}
        accent={SUBJECT_META.Math.accent}
      />
      <td
        className="px-4 py-3 mono text-[14px] text-right"
        style={{ color: "#e8e6e1" }}
      >
        {total}
        <span
          className="text-[10px]"
          style={{ color: "rgba(232,230,225,0.35)" }}
        >
          /{totalMax}
        </span>
      </td>
      <td className="px-4 py-3 text-right whitespace-nowrap">
        <button
          onClick={onEdit}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded mr-1"
          style={{ color: "rgba(232,230,225,0.4)" }}
          aria-label={`Edit ${t.name}`}
          title="Edit"
        >
          <Pencil size={14} strokeWidth={1.5} />
        </button>
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded"
          style={{ color: "rgba(232,230,225,0.4)" }}
          aria-label={`Delete ${t.name}`}
          title="Delete"
        >
          <Trash2 size={14} strokeWidth={1.5} />
        </button>
      </td>
    </tr>
  );
}

// Row in edit mode — inputs + Save/Cancel
function EditRow({ test, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: test.name,
    date: test.date,
    maxPerSubject: String(testMax(test)),
    Physics: String(test.Physics),
    Chemistry: String(test.Chemistry),
    Math: String(test.Math),
  });
  const [err, setErr] = useState("");

  const save = () => {
    const max = Math.max(
      1,
      parseFloat(form.maxPerSubject) || DEFAULT_MAX_PER_SUBJECT
    );
    const phy = parseFloat(form.Physics);
    const chem = parseFloat(form.Chemistry);
    const mat = parseFloat(form.Math);

    if ([phy, chem, mat].some((v) => isNaN(v))) {
      setErr("Enter valid numbers for all subjects.");
      return;
    }
    if ([phy, chem, mat].some((v) => v > max || v < -max)) {
      setErr(`Scores must be between -${max} and ${max}.`);
      return;
    }
    onSave({
      name: form.name.trim() || test.name,
      date: form.date,
      maxPerSubject: max,
      Physics: phy,
      Chemistry: chem,
      Math: mat,
    });
  };

  // Keyboard shortcuts: Enter saves, Escape cancels
  const onKey = (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") onCancel();
  };

  const cellStyle = {
    background: "rgba(198,160,220,0.04)",
    border: "1px solid rgba(198,160,220,0.25)",
    color: "#e8e6e1",
  };

  return (
    <>
      <tr
        style={{
          background: "rgba(198,160,220,0.05)",
          borderBottom: err
            ? "none"
            : "1px solid rgba(232,230,225,0.04)",
        }}
      >
        <td className="px-4 py-3">
          {test.photo ? (
            <img
              src={test.photo}
              alt=""
              className="rounded-sm"
              style={{ width: 32, height: 40, objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                width: 32,
                height: 40,
                border: "1px dashed rgba(232,230,225,0.15)",
                borderRadius: 3,
              }}
            />
          )}
        </td>
        <td className="px-4 py-2">
          <div className="flex gap-1.5 items-center">
            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm((p) => ({ ...p, name: e.target.value }))
              }
              onKeyDown={onKey}
              className="w-full px-2 py-1.5 outline-none rounded-sm"
              style={{
                ...cellStyle,
                fontFamily: "'Fraunces', serif",
                fontSize: 13,
              }}
              autoFocus
            />
            <input
              type="number"
              min="1"
              value={form.maxPerSubject}
              onChange={(e) =>
                setForm((p) => ({ ...p, maxPerSubject: e.target.value }))
              }
              onKeyDown={onKey}
              className="w-14 px-2 py-1.5 outline-none rounded-sm mono text-[11px] text-center"
              style={cellStyle}
              title="Max per subject"
            />
          </div>
        </td>
        <td className="px-4 py-2">
          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm((p) => ({ ...p, date: e.target.value }))
            }
            onKeyDown={onKey}
            className="w-full px-2 py-1.5 outline-none rounded-sm mono text-[11px]"
            style={{ ...cellStyle, colorScheme: "dark" }}
          />
        </td>
        {["Physics", "Chemistry", "Math"].map((s) => (
          <td key={s} className="px-2 py-2">
            <input
              type="number"
              value={form[s]}
              onChange={(e) =>
                setForm((p) => ({ ...p, [s]: e.target.value }))
              }
              onKeyDown={onKey}
              className="w-16 px-2 py-1.5 outline-none rounded-sm mono text-[13px] text-right"
              style={cellStyle}
            />
          </td>
        ))}
        <td className="px-4 py-2 mono text-[12px] text-right">
          <span style={{ color: "rgba(232,230,225,0.55)" }}>
            {(
              (parseFloat(form.Physics) || 0) +
              (parseFloat(form.Chemistry) || 0) +
              (parseFloat(form.Math) || 0)
            ).toFixed(0)}
          </span>
        </td>
        <td className="px-4 py-2 text-right whitespace-nowrap">
          <button
            onClick={save}
            className="p-1.5 rounded mr-1 transition-colors"
            style={{
              background: "rgba(168,198,134,0.15)",
              color: "#a8c686",
              border: "1px solid rgba(168,198,134,0.35)",
            }}
            title="Save (Enter)"
            aria-label="Save"
          >
            <Check size={13} strokeWidth={2} />
          </button>
          <button
            onClick={onCancel}
            className="p-1.5 rounded transition-colors"
            style={{
              background: "rgba(232,230,225,0.05)",
              color: "rgba(232,230,225,0.5)",
              border: "1px solid rgba(232,230,225,0.15)",
            }}
            title="Cancel (Esc)"
            aria-label="Cancel"
          >
            <X size={13} strokeWidth={2} />
          </button>
        </td>
      </tr>
      {err && (
        <tr
          style={{
            borderBottom: "1px solid rgba(232,230,225,0.04)",
          }}
        >
          <td
            colSpan="8"
            className="px-4 pb-2 text-[12px] italic"
            style={{
              color: "#e28b7c",
              background: "rgba(198,160,220,0.05)",
            }}
          >
            {err}
          </td>
        </tr>
      )}
    </>
  );
}

// Full-screen photo preview modal
function PhotoPreviewModal({ test, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!test || !test.photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{
        background: "rgba(10,11,13,0.92)",
        backdropFilter: "blur(8px)",
      }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full"
        style={{
          background: "rgba(232,230,225,0.06)",
          border: "1px solid rgba(232,230,225,0.12)",
          color: "rgba(232,230,225,0.7)",
        }}
      >
        <X size={14} strokeWidth={1.5} />
        <span className="mono text-[11px] uppercase tracking-[0.22em]">
          Close
        </span>
      </button>

      <div
        className="flex flex-col items-center max-w-4xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mono text-[10px] uppercase tracking-[0.28em] mb-3"
          style={{ color: "rgba(198,160,220,0.7)" }}
        >
          Score report
        </div>
        <div
          className="text-2xl font-light italic mb-4 text-center"
          style={{
            fontFamily: "'Fraunces', serif",
            color: "#e8e6e1",
          }}
        >
          {test.name}
        </div>
        <img
          src={test.photo}
          alt={`${test.name} score report`}
          className="rounded-sm"
          style={{
            maxWidth: "100%",
            maxHeight: "75vh",
            objectFit: "contain",
            boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          }}
        />
      </div>
    </div>
  );
}

function ScoreCell({ value, max, accent }) {
  const m = max || DEFAULT_MAX_PER_SUBJECT;
  const pct = value / m;
  return (
    <td className="px-5 py-3 mono text-[13px] text-right">
      <span style={{ color: pct < 0.3 ? "#e28b7c" : accent }}>
        {value}
      </span>
    </td>
  );
}

// ==================== POMODORO ====================
function PomodoroView({ onSessionComplete }) {
  const [subject, setSubject] = useState("Physics");
  const [mode, setMode] = useState("focus"); // focus | short | long
  const durations = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
  const [secondsLeft, setSecondsLeft] = useState(durations.focus);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useLocalState("jee:sessions:v1", []);

  // reset when mode changes & not running
  useEffect(() => {
    if (!running) setSecondsLeft(durations[mode]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setRunning(false);
          if (mode === "focus") {
            const entry = {
              subject,
              minutes: 25,
              at: new Date().toISOString(),
            };
            setSessions((prev) => [entry, ...prev].slice(0, 50));
            onSessionComplete(subject, 25);
            try {
              // gentle chime
              const ctx = new (window.AudioContext ||
                window.webkitAudioContext)();
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.frequency.value = 660;
              o.type = "sine";
              g.gain.setValueAtTime(0.0001, ctx.currentTime);
              g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.05);
              g.gain.exponentialRampToValueAtTime(
                0.0001,
                ctx.currentTime + 1.1
              );
              o.connect(g);
              g.connect(ctx.destination);
              o.start();
              o.stop(ctx.currentTime + 1.2);
            } catch {}
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, subject, onSessionComplete, setSessions]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const pct = 1 - secondsLeft / durations[mode];

  const todaysMinutes = useMemo(() => {
    const today = new Date().toDateString();
    return sessions
      .filter((s) => new Date(s.at).toDateString() === today)
      .reduce((a, s) => a + s.minutes, 0);
  }, [sessions]);

  const meta = SUBJECT_META[subject];

  return (
    <div className="fade-in">
      <div className="mb-10">
        <div
          className="mono text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: "rgba(232,230,225,0.45)" }}
        >
          Pomodoro timer
        </div>
        <h1
          className="text-5xl md:text-6xl font-light"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Focus block<span style={{ color: meta.accent }}>.</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div
          className="lg:col-span-3 p-8 md:p-10 rounded-sm flex flex-col items-center text-center relative overflow-hidden"
          style={{
            background: "rgba(232,230,225,0.02)",
            border: "1px solid rgba(232,230,225,0.08)",
          }}
        >
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-50"
            style={{ background: meta.accentSoft }}
          />

          {/* Mode tabs */}
          <div
            className="relative inline-flex rounded-full p-1 mb-8"
            style={{
              background: "rgba(232,230,225,0.04)",
              border: "1px solid rgba(232,230,225,0.08)",
            }}
          >
            {[
              { k: "focus", l: "Focus · 25" },
              { k: "short", l: "Short · 5" },
              { k: "long", l: "Long · 15" },
            ].map((m) => (
              <button
                key={m.k}
                onClick={() => {
                  setRunning(false);
                  setMode(m.k);
                }}
                className="px-4 py-1.5 rounded-full mono text-[11px] uppercase tracking-[0.18em] transition-all"
                style={{
                  background:
                    mode === m.k ? meta.accent : "transparent",
                  color: mode === m.k ? "#0a0b0d" : "rgba(232,230,225,0.6)",
                }}
              >
                {m.l}
              </button>
            ))}
          </div>

          {/* Ring */}
          <div className="relative w-64 h-64 md:w-72 md:h-72 my-4">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="rgba(232,230,225,0.06)"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke={meta.accent}
                strokeWidth="1"
                strokeLinecap="round"
                strokeDasharray={`${pct * 289.03} 289.03`}
                style={{
                  transition: "stroke-dasharray 1s linear",
                  filter: `drop-shadow(0 0 6px ${meta.accent}aa)`,
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div
                className="mono font-light"
                style={{
                  fontSize: "clamp(44px, 8vw, 64px)",
                  color: "#e8e6e1",
                  letterSpacing: "-0.02em",
                }}
              >
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}
              </div>
              <div
                className="mono text-[10px] uppercase tracking-[0.28em] mt-2"
                style={{ color: meta.accent }}
              >
                {subject}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setRunning((r) => !r)}
              className="px-8 py-3 rounded-sm mono text-xs uppercase tracking-[0.22em] transition-all"
              style={{
                background: meta.accent,
                color: "#0a0b0d",
              }}
            >
              {running ? "Pause" : secondsLeft === 0 ? "Start new" : "Start"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(durations[mode]);
              }}
              className="px-6 py-3 rounded-sm mono text-xs uppercase tracking-[0.22em] transition-all"
              style={{
                background: "transparent",
                border: "1px solid rgba(232,230,225,0.15)",
                color: "rgba(232,230,225,0.7)",
              }}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Subject picker */}
          <div
            className="p-6 rounded-sm"
            style={{
              background: "rgba(232,230,225,0.02)",
              border: "1px solid rgba(232,230,225,0.08)",
            }}
          >
            <div
              className="mono text-[10px] uppercase tracking-[0.22em] mb-3"
              style={{ color: "rgba(232,230,225,0.5)" }}
            >
              Log session to
            </div>
            <div className="space-y-2">
              {Object.keys(SUBJECT_META).map((s) => {
                const m = SUBJECT_META[s];
                const Icon = m.icon;
                const active = subject === s;
                return (
                  <button
                    key={s}
                    onClick={() => setSubject(s)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-all"
                    style={{
                      background: active
                        ? m.accentSoft
                        : "rgba(232,230,225,0.02)",
                      border: `1px solid ${
                        active ? m.accent + "55" : "rgba(232,230,225,0.06)"
                      }`,
                    }}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.5}
                      style={{
                        color: active ? m.accent : "rgba(232,230,225,0.5)",
                      }}
                    />
                    <span
                      className="text-[15px]"
                      style={{
                        color: active ? "#e8e6e1" : "rgba(232,230,225,0.7)",
                        fontFamily: "'Fraunces', serif",
                      }}
                    >
                      {s}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Today's total */}
          <div
            className="p-6 rounded-sm"
            style={{
              background: "rgba(232,230,225,0.02)",
              border: "1px solid rgba(232,230,225,0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp
                size={14}
                strokeWidth={1.5}
                style={{ color: "#a8c686" }}
              />
              <div
                className="mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: "rgba(232,230,225,0.5)" }}
              >
                Today
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="text-4xl font-light mono"
                style={{ color: "#a8c686" }}
              >
                {todaysMinutes}
              </span>
              <span
                className="mono text-[12px]"
                style={{ color: "rgba(232,230,225,0.4)" }}
              >
                min focused
              </span>
            </div>
            <div
              className="mt-4 text-[13px] italic"
              style={{ color: "rgba(232,230,225,0.55)" }}
            >
              {sessions.length} total session
              {sessions.length === 1 ? "" : "s"} logged.
            </div>
          </div>

          {/* Recent sessions */}
          {sessions.length > 0 && (
            <div
              className="p-6 rounded-sm"
              style={{
                background: "rgba(232,230,225,0.02)",
                border: "1px solid rgba(232,230,225,0.08)",
              }}
            >
              <div
                className="mono text-[10px] uppercase tracking-[0.22em] mb-3"
                style={{ color: "rgba(232,230,225,0.5)" }}
              >
                Recent
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto scroll-thin pr-1">
                {sessions.slice(0, 6).map((s, i) => {
                  const m = SUBJECT_META[s.subject];
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: m?.accent || "#e8a87c" }}
                        />
                        <span style={{ color: "rgba(232,230,225,0.85)" }}>
                          {s.subject}
                        </span>
                      </div>
                      <div
                        className="mono text-[11px]"
                        style={{ color: "rgba(232,230,225,0.45)" }}
                      >
                        {s.minutes}m · {formatRelativeTime(s.at)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== DEEP WORK MODE ====================
function DeepWorkMode({ goal, setGoal, onExit }) {
  // Independent session timer, starts at 25 min and counts down.
  // Users can adjust via +5 / -5 buttons.
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setRunning(false);
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.frequency.value = 528;
            o.type = "sine";
            g.gain.setValueAtTime(0.0001, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.05);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
            o.connect(g);
            g.connect(ctx.destination);
            o.start();
            o.stop(ctx.currentTime + 1.5);
          } catch {}
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // ESC to exit deep work
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onExit();
      if (e.key === " " && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        setRunning((r) => !r);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onExit]);

  const adjust = (deltaMin) => {
    const next = Math.max(5 * 60, Math.min(120 * 60, totalSeconds + deltaMin * 60));
    setTotalSeconds(next);
    if (!running) setSecondsLeft(next);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(totalSeconds);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const pct = 1 - secondsLeft / totalSeconds;

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative px-6"
      style={{
        background:
          "radial-gradient(ellipse at center, #0f1114 0%, #060708 100%)",
        color: "#e8e6e1",
        fontFamily: "'Fraunces', 'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Font imports + styles reused from main app */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=JetBrains+Mono:wght@400;500&display=swap');
        .dw-mono { font-family: 'JetBrains Mono', monospace; font-feature-settings: "tnum"; }
        .dw-fade { animation: dwfade 0.6s ease both; }
        @keyframes dwfade { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: none; } }
        .dw-pulse { animation: dwpulse 3s ease-in-out infinite; }
        @keyframes dwpulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
      `}</style>

      {/* Exit button, top right */}
      <button
        onClick={onExit}
        className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-2 px-4 py-2 rounded-full transition-all"
        style={{
          background: "rgba(232,230,225,0.04)",
          border: "1px solid rgba(232,230,225,0.08)",
          color: "rgba(232,230,225,0.5)",
        }}
        aria-label="Exit Deep Work mode"
      >
        <X size={14} strokeWidth={1.5} />
        <span className="dw-mono text-[11px] uppercase tracking-[0.22em]">
          Exit
        </span>
      </button>

      {/* Subtle label */}
      <div
        className="dw-mono text-[10px] uppercase tracking-[0.32em] mb-10 dw-pulse dw-fade"
        style={{ color: "rgba(198,160,220,0.7)" }}
      >
        Deep Work · {new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })}
      </div>

      {/* Ring countdown */}
      <div className="relative w-[280px] h-[280px] md:w-[360px] md:h-[360px] dw-fade mb-10">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="47"
            fill="none"
            stroke="rgba(232,230,225,0.05)"
            strokeWidth="0.6"
          />
          <circle
            cx="50"
            cy="50"
            r="47"
            fill="none"
            stroke="#c6a0dc"
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeDasharray={`${pct * 295.31} 295.31`}
            style={{
              transition: "stroke-dasharray 1s linear",
              filter: "drop-shadow(0 0 10px rgba(198,160,220,0.7))",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="dw-mono font-light"
            style={{
              fontSize: "clamp(60px, 12vw, 96px)",
              letterSpacing: "-0.03em",
              color: "#e8e6e1",
              lineHeight: 1,
            }}
          >
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 dw-fade mb-12">
        <button
          onClick={() => adjust(-5)}
          disabled={running}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
          style={{
            background: "rgba(232,230,225,0.04)",
            border: "1px solid rgba(232,230,225,0.1)",
            color: "rgba(232,230,225,0.6)",
            opacity: running ? 0.4 : 1,
            cursor: running ? "not-allowed" : "pointer",
          }}
          aria-label="Decrease by 5 minutes"
        >
          <Minus size={14} strokeWidth={1.5} />
        </button>

        <button
          onClick={() => setRunning((r) => !r)}
          className="px-10 py-3 rounded-sm dw-mono text-[11px] uppercase tracking-[0.28em] inline-flex items-center gap-2 transition-all"
          style={{
            background: running ? "transparent" : "#c6a0dc",
            border: running
              ? "1px solid rgba(198,160,220,0.4)"
              : "1px solid #c6a0dc",
            color: running ? "#c6a0dc" : "#0a0b0d",
          }}
        >
          {running ? (
            <>
              <Pause size={13} strokeWidth={2} /> Pause
            </>
          ) : (
            <>
              <Play size={13} strokeWidth={2} /> {secondsLeft === 0 ? "Again" : "Begin"}
            </>
          )}
        </button>

        <button
          onClick={() => adjust(5)}
          disabled={running}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
          style={{
            background: "rgba(232,230,225,0.04)",
            border: "1px solid rgba(232,230,225,0.1)",
            color: "rgba(232,230,225,0.6)",
            opacity: running ? 0.4 : 1,
            cursor: running ? "not-allowed" : "pointer",
          }}
          aria-label="Increase by 5 minutes"
        >
          <Plus size={14} strokeWidth={1.5} />
        </button>

        <button
          onClick={reset}
          className="ml-2 w-9 h-9 rounded-full flex items-center justify-center transition-all"
          style={{
            background: "rgba(232,230,225,0.04)",
            border: "1px solid rgba(232,230,225,0.1)",
            color: "rgba(232,230,225,0.6)",
          }}
          aria-label="Reset"
          title="Reset"
        >
          <RotateCw size={13} strokeWidth={1.5} />
        </button>
      </div>

      {/* Current Goal */}
      <div className="w-full max-w-xl dw-fade">
        <div
          className="dw-mono text-[10px] uppercase tracking-[0.28em] mb-3 text-center"
          style={{ color: "rgba(232,230,225,0.4)" }}
        >
          Current goal
        </div>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="What will you solve in this block?"
          rows={2}
          className="w-full bg-transparent outline-none resize-none text-center"
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "22px",
            fontWeight: 300,
            color: "#e8e6e1",
            fontStyle: goal ? "normal" : "italic",
            borderBottom: "1px solid rgba(232,230,225,0.1)",
            paddingBottom: "10px",
            lineHeight: 1.4,
          }}
        />
      </div>

      {/* Hint */}
      <div
        className="absolute bottom-6 md:bottom-8 dw-mono text-[10px] uppercase tracking-[0.28em]"
        style={{ color: "rgba(232,230,225,0.25)" }}
      >
        space to start/pause · esc to exit
      </div>
    </div>
  );
}

// ==================== FORMULA TOOLTIP ====================
// A small floating popup showing the 3 most important formulas for a chapter.
// Shown when the user hovers over a chapter row (or focuses it via keyboard).
function FormulaTooltip({ chapterName, accent, visible, anchorRect }) {
  if (!visible || !anchorRect) return null;
  const formulas = FORMULAS[chapterName];

  // Position: prefer above the anchor; fall back to below if near top of viewport.
  const TOOLTIP_WIDTH = 320;
  const GAP = 10;
  const wantsAbove = anchorRect.top > 220;
  const top = wantsAbove
    ? anchorRect.top - GAP
    : anchorRect.bottom + GAP;
  // Clamp left so it doesn't run off the screen
  const rawLeft = anchorRect.left + anchorRect.width / 2 - TOOLTIP_WIDTH / 2;
  const left = Math.max(
    12,
    Math.min(rawLeft, window.innerWidth - TOOLTIP_WIDTH - 12)
  );

  return (
    <div
      className="fixed z-50 pointer-events-none"
      style={{
        top,
        left,
        width: TOOLTIP_WIDTH,
        transform: wantsAbove ? "translateY(-100%)" : "none",
        animation: "tooltipFade 0.18s ease both",
      }}
    >
      <style>{`
        @keyframes tooltipFade {
          from { opacity: 0; transform: ${
            wantsAbove ? "translateY(-100%) translateY(4px)" : "translateY(-4px)"
          }; }
          to { opacity: 1; transform: ${
            wantsAbove ? "translateY(-100%)" : "translateY(0)"
          }; }
        }
      `}</style>
      <div
        className="p-4 rounded-sm shadow-2xl"
        style={{
          background: "rgba(18,20,24,0.98)",
          border: `1px solid ${accent}44`,
          boxShadow: `0 10px 40px rgba(0,0,0,0.5), 0 0 0 1px ${accent}22, 0 0 20px ${accent}22`,
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={11} strokeWidth={1.5} style={{ color: accent }} />
          <div
            className="mono text-[9px] uppercase tracking-[0.24em]"
            style={{ color: accent }}
          >
            Quick revision
          </div>
        </div>

        {formulas && formulas.length > 0 ? (
          <div className="space-y-2.5">
            {formulas.slice(0, 3).map((f, i) => (
              <div key={i}>
                <div
                  className="mono text-[9px] uppercase tracking-[0.18em] mb-0.5"
                  style={{ color: "rgba(232,230,225,0.4)" }}
                >
                  {f.name}
                </div>
                <div
                  className="mono text-[13px] leading-tight"
                  style={{ color: "rgba(232,230,225,0.95)" }}
                >
                  {f.expr}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="text-[13px] italic"
            style={{
              color: "rgba(232,230,225,0.55)",
              fontFamily: "'Fraunces', serif",
            }}
          >
            Formula pack coming soon for this chapter.
          </div>
        )}
      </div>
    </div>
  );
}

// Hook to manage tooltip state for a chapter row
function useFormulaTooltip() {
  const [active, setActive] = useState(null); // { chapterName, accent, rect } | null

  const show = (chapterName, accent, el) => {
    if (!el) return;
    setActive({
      chapterName,
      accent,
      rect: el.getBoundingClientRect(),
    });
  };
  const hide = () => setActive(null);

  return { active, show, hide };
}

// ==================== REVISION BADGE ====================
function RevisionBadge({ chapter, accent, onMarkRevised, compact = false }) {
  if (!needsRevision(chapter)) return null;
  const days = daysSince(chapter.lastInteracted);

  if (compact) {
    return (
      <div
        className="inline-flex items-center justify-center shrink-0"
        title={`Needs revision — last touched ${days} days ago`}
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#e28b7c",
          boxShadow: "0 0 8px #e28b7c99",
        }}
      />
    );
  }

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onMarkRevised && onMarkRevised();
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full transition-all"
      style={{
        background: "rgba(226,139,124,0.12)",
        border: "1px solid rgba(226,139,124,0.35)",
        color: "#e28b7c",
      }}
      title="Click to mark as revised (resets the 15-day timer)"
    >
      <Eye size={9} strokeWidth={2} />
      <span
        className="mono text-[9px] uppercase tracking-[0.18em]"
      >
        Revise · {days}d
      </span>
    </button>
  );
}

// ==================== Helpers ====================
function confidenceColor(c) {
  if (c <= 0) return "rgba(232,230,225,0.3)";
  if (c <= 3) return "#e28b7c"; // red
  if (c <= 7) return "#e8c87c"; // yellow
  return "#a8c686"; // green
}

function formatRelativeTime(iso) {
  const then = new Date(iso);
  const diffMin = Math.floor((Date.now() - then.getTime()) / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return then.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
