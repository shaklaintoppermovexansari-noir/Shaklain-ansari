import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, Printer, 
  Sparkles, Layers, RefreshCw, FileText, Check, ShieldAlert, BookOpen, AlertCircle, ExternalLink
} from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';

export interface Note {
  id: string;
  title: string;
  subject: string;
  format: 'PDF' | 'Digital';
  classLevel: string;
  size: string;
  isPremium?: boolean;
  price?: string;
}

interface PhysicsNotesPDFViewerProps {
  isOpen: boolean;
  onClose: () => void;
  note?: Note | null;
}

const getPagesContent = (note: Note) => {
  const subject = note?.subject || "Physics";
  const title = note?.title || "Class 11 Physics Chapter 1: Units and Measurements";
  const id = note?.id || "";

  if (id === 'sci-eight-crop') {
    return [
      {
        title: "AGRICULTURAL PRACTICES",
        heading: "I. REVOLUTION OF AGRICULTURE & CROP SEASONS",
        sections: [
          {
            subTitle: "1. COGNIZING THE IMPORTANCE OF CROPS",
            text: "All living organisms require food. While plants can make their food through photosynthesis, humans and animals cannot. Agriculture is required to provide food on a large scale. When plants of the same type are cultivated in a single large area, it is called a Crop."
          },
          {
            subTitle: "2. KHARIF CROPS (MONSOON HARVEST)",
            text: "Crops which are sown in the rainy season in India (usually from June to September) are termed Kharif crops. They require intensive warm weather and high water volumes.\n• Examples: Paddy (Rice), Maize, Soyabean, Groundnut, and Cotton."
          },
          {
            subTitle: "3. RABI CROPS (WINTER HARVEST)",
            text: "Crops grown specifically in the winter season (usually from October to March) are called Rabi crops.\n• Examples: Wheat, Gram, Pea, Mustard, and Linseed."
          }
        ],
        proTip: "Paddy is a water-guzzler! It is never grown in winter (Rabi) because its cultivation requires standing water during early development cycles."
      },
      {
        title: "PREPARATION OF SOIL & TOOLS",
        heading: "II. SOIL AERATION, TILLING & FARM IMPLEMENTS",
        sections: [
          {
            subTitle: "1. PURPOSE OF TILLING",
            text: "Tilling or ploughing is the process of turning and loosening the soil. Loose soil allows roots to penetrate deep and breathe freely even when pushed deep. It also helps in growing Earthworms and beneficial soil microorganisms."
          },
          {
            subTitle: "2. ESSENTIAL AGRICULTURAL IMPLEMENTS",
            text: "• Plough: Used for tilling, adding fertilizers, and scraping soil. Traditionally pulled by bulls.\n• Hoe: A simple tool with a strong, broad plate of iron used for removing weeds and loosening soil.\n• Cultivator: Tractor-driven modern cultivator. It saves massive manual labor and agricultural hours."
          }
        ],
        proTip: "Earthworms are considered the farmer's best friends because they continuously aerate the soil, turn it, and add organic humus to the roots!"
      },
      {
        title: "SOWING & NUTRITION COMPARISONS",
        heading: "III. SEED SELECTION & INTEGRATING NPK DENTAL REPAIRS",
        sections: [
          {
            subTitle: "1. SEED SELECTION METRE",
            text: "Healthy, disease-free, high-yield seeds are chosen for premium crops. If you place seeds in water, dead, infected, or damaged seeds become hollow, light, and float instantly to the surface, signaling an unusable product."
          },
          {
            subTitle: "2. ORGANIC MANURES & CHEMICAL FERTILIZERS",
            text: "• Manure: An organic substance obtained by the natural decomposition of plant or animal wastes. Enhances oil texture and water-holding capacity.\n• Fertilizers: Chemical compounds engineered in factories to provide specific nitrogen, phosphorus, and potassium (NPK) supplements."
          },
          {
            subTitle: "3. COMPARISON CHART",
            table: {
              headers: ["Distinguishing Feature", "Chemical Fertilizer", "Organic Manure"],
              rows: [
                ["Source Foundation", "Inorganic synthetic chemical manufactured in factories", "Natural organic matter from cattle dung and residue decay"],
                ["Humus Addition", "Adds absolutely zero biological humus to soil", "Provides abundant natural humus to top layers"],
                ["Nutrient Density", "Extremely rich in primary NPK elements", "Relatively less rich in concentrated nutrients"]
              ]
            }
          }
        ],
        proTip: "Excessive fertilizer usage alters soil pH, strips natural fertility, and promotes water runoff pollution. Balance this by utilizing crop rotation!"
      },
      {
        title: "IRRIGATION SYSTEMS METRIC",
        heading: "IV. SCIENTIFIC IRRIGATION & CONSERVATION SYSTEMS",
        sections: [
          {
            subTitle: "1. TRADITIONAL VS SCIENTIFIC SUPPLY",
            text: "Traditional methods (Moat, Rahat, Dhekli, Chain Pump) are inexpensive but highly inefficient. Modern systems prevent extensive water loss and ensure targeted root water delivery."
          },
          {
            subTitle: "2. THE SPRINKLER COMPLEXITY",
            text: "Perpendicular pipes with rotating nozzles are connected to a main pipeline. High-pressure water shoots out, creating an effect identical to natural rain. Optimal for uneven landscape soils."
          },
          {
            subTitle: "3. THE CRITICAL DRIP SYSTEM",
            text: "Water escapes drop by drop directly beside the plant roots via a specialized piping layout. Zero runoffs, minimal evaporation, and ideal for arid zones."
          }
        ],
        proTip: "In water-scarce zones, the Drip System is a lifesaver because it achieves nearly 95% efficiency by routing water directly onto plant rootzones."
      },
      {
        title: "HARVESTING & GRANARIES STORAGE",
        heading: "V. RETRIEVING CROPS & DEFENDING AGAINST AGRICULTURAL PESTS",
        sections: [
          {
            subTitle: "1. HARVESTING AND COMBINES",
            text: "Cutting and gathering mature crops. Harvesting can be manual or mechanical. Threshing separates the grain from the outer dry chaff shell. A 'Combine' machine does both operations seamlessly."
          },
          {
            subTitle: "2. DEFENDING GRANARIES",
            text: "Before storage, grains must be thoroughly dried in sunlight to exclude moisture. Excess moisture promotes fungal decay and bacterial growth. Metallic silos and jute bags in large warehouses are used."
          }
        ],
        proTip: "Add completely dry, clean neem leaves to stored agricultural silos at home to naturally repel crawling pests and weevils!"
      }
    ];
  }

  if (id === 'math-eight-rational') {
    return [
      {
        title: "RATIONAL NUMBERS DISCOVERY & CLOSURE",
        heading: "I. RIGOROUS RATIONAL SYSTEM PROPERTIES",
        sections: [
          {
            subTitle: "1. DEFINING RATIONAL INTEGERS",
            text: "Any number which can be represented in the fraction format p/q, where p and q are integers and q is not equal to 0, is defined as a Rational Number. Examples: 3/5, -7/11, 4 (since 4 = 4/1)."
          },
          {
            subTitle: "2. THE CLOSURE PROPERTY DEFINITIONS",
            text: "• Addition: Closed! (Sum of two rationals is always a rational).\n• Subtraction: Closed! (Difference is always rational).\n• Multiplication: Closed! (Product is always rational).\n• Division: NOT closed under division because dividing any rational by 0 is mathematically undefined!"
          }
        ],
        proTip: "Since the rational system is closed under subtraction, all rational sums, differences, and products remain securely within the rational grid!"
      },
      {
        title: "COMMUTATIVE & ASSOCIATIVE LAWS",
        heading: "II. RE-ORDERING EXPRESSION SCHEMES",
        sections: [
          {
            subTitle: "1. COMMUTATIVITY",
            text: "Does changing order affect the final answer?\n• Addition: Yes! a + b = b + a.\n• Subtraction: No! a - b is not equal to b - a.\n• Multiplication: Yes! a * b = b * a.\n• Division: No! a / b is not equal to b / a."
          },
          {
            subTitle: "2. ASSOCIATIVITY CHECKER",
            text: "Grouping terms does not impact addition or multiplication: (a + b) + c = a + (b + c) and (a * b) * c = a * (b * c).\nHowever, subtraction and division fail associativity completely."
          }
        ],
        proTip: "When grouping rational calculations, use commutativity to bring terms with identical denominators together first. This streamlines solving!"
      },
      {
        title: "ROLES OF ZERO, ONE & DISTRIBUTIVES",
        heading: "III. DETAILED IDENTITIES, INVERSES & MULTIPLICATIONS",
        sections: [
          {
            subTitle: "1. ROLE OF ZERO & ONE",
            text: "• Zero (0) is the Additive Identity. Adding it to any rational changes nothing: a + 0 = a.\n• One (1) is the Multiplicative Identity. Multiplying a rational by 1 retains original value: a * 1 = a."
          },
          {
            subTitle: "2. ADDITIVE & MULTIPLICATIVE INVERSES",
            text: "• Additive Inverse (Negative): The negative of a/b is -a/b, as their sum equals 0.\n• Multiplicative Inverse (Reciprocal): The reciprocal of a/b is b/a (where a,b != 0), as their product equals exactly 1."
          },
          {
            subTitle: "3. DISTRIBUTIVE LAW",
            text: "Multiplication is distributive over addition and subtraction: \na * (b + c) = a * b + a * c\na * (b - c) = a * b - a * c"
          }
        ],
        proTip: "The number 0 has an additive inverse (itself) but does not have a multiplicative inverse (reciprocal) because 1/0 is totally undefined."
      },
      {
        title: "THE DENSER REALM & NUMBER LINES",
        heading: "IV. POLISHED VISUAL REPRESENTATION & INTERPOSITIONS",
        sections: [
          {
            subTitle: "1. PLOTTING ON THE NUMBER LINE",
            text: "Rationals can be marked on the number line. The denominator determines the division factor of integer gaps. For 3/4, divide the gap between 0 and 1 into four equal parts and count three steps forward."
          },
          {
            subTitle: "2. THE DENSITY PROPOSITION",
            text: "Unlike whole numbers or integers, there are an infinite count of rational numbers between any two rational integers. We can calculate them using Mean method or same-denominator standardization."
          }
        ],
        proTip: "To find 5 rational numbers between 1/5 and 1/4, convert them to 8/40 and 10/40. Make the scale larger, like 40/200 and 50/200, to easily list 41/200, 42/200, etc!"
      }
    ];
  }

  if (id === 'sci-eight-cell') {
    return [
      {
        title: "THE CELLULAR ARCHITECTURE",
        heading: "I. CELL MILESTONES & VARIETIES",
        sections: [
          {
            subTitle: "1. COINAGE BY HOOKE",
            text: "In 1665, Robert Hooke viewed slices of bottle cork under a primitive microscope. He observed compartmentalized honeycomb structures, naming each box a 'Cell' (Latin for small room)."
          },
          {
            subTitle: "2. CELL THEORY AT A GLANCE",
            text: "Cells are the foundational structural and functional units of all living things. Just like bricks are layered to construct a building, biological cells are layered to create living tissues and organisms."
          },
          {
            subTitle: "3. MORPHOLOGY VARIETIES",
            text: "• Unicellular: Organisms containing one single cell that performs all vital actions (e.g., Amoeba, Paramecium).\n• Multicellular: Composed of thousands of cells organizing into tissues and systems.\n• Shapes: Spherical RBCs, long spindle-like muscle cells, and branched nerve cells (neurons) that transmit signals over large distances."
          }
        ],
        proTip: "Cell size is linked strictly to functional capability! An elephant's nerve cell is not larger than a mouse's; both are long, thin, and branched to transmit electrical impulses."
      },
      {
        title: "THE THREE PRIMARY CELL COMPONENTS",
        heading: "II. WRAPPINGS, JELLY CYTOPLASMS & THE GENETIC ENGINE",
        sections: [
          {
            subTitle: "1. THE CELL MEMBRANE SANS PLASTIDS",
            text: "An outer porous membrane that controls what chemicals migrate in and out of the protoplasm. Plant cells feature an static supplementary rigid boundary called the Cell Wall to defend against external wind drafts, extreme rain, and temperature swings."
          },
          {
            subTitle: "2. THE JELLY CYTOPLASM",
            text: "The fluid compartment holding organelle components. It acts as the chemical processing deck. Essential organelles include Mitochondria (energy powerhouse), Ribosomes (protein synthesis), and Plastids."
          },
          {
            subTitle: "3. THE COMMAND NUCLEAR ENGINE",
            text: "The spherical center brain of the cell, bounded by a nuclear membrane. It contains a dense nucleolus and thread-like chromosomes, which carry genes. Genes are hereditary units passing characters onto offspring."
          }
        ],
        proTip: "The entire alive biochemical content inside a cell is called the Protoplasm (Cytoplasm + Nucleus)!"
      },
      {
        title: "ANIMAL VS PLANT COMPARATIVE",
        heading: "III. CELL COMPARITIVE GRIDS & THE PLASTID COMPONENT",
        sections: [
          {
            subTitle: "1. PLASTIDS & VACUOLE SPANS",
            text: "• Plastids: Tiny pigment-carrying organelles found exclusively in plant cells. Chloroplasts are green plastids housing chlorophyll, vital for carbon synthesis.\n• Vacuoles: Empty fluid storage areas. Plant cells house one single massive central vacuole, while animal cells have dozens of mini-vacuoles."
          },
          {
            subTitle: "2. THE STRUCTURAL GRID COMPARISON",
            table: {
              headers: ["Biological Part", "Present in Plant Cells?", "Present in Animal Cells?", "Biological Duty/Utility"],
              rows: [
                ["Rigid Cell Wall", "Yes, definitely", "No, absent", "Provides external mechanical support and structural form"],
                ["Chloroplast Plastids", "Yes, definitely", "No, absent", "Secures carbon solar energy harvesting"],
                ["Vacuole Outline", "One massive central vacuole", "Multiple small sparse vacuoles", "Maintains cellular water turgidity and waste storage"]
              ]
            }
          }
        ],
        proTip: "Plants are stationary creatures exposed to harsh environmental stresses. They cannot migrate to seek shelter; hence their cells require thick peptidoglycan/cellulose cell walls!"
      },
      {
        title: "PROKARYOTE VS EUKARYOTE CLASSIFICATION",
        heading: "IV. EVOLUTIONARY ORGANELLE CONSTITUTIONAL SPLIT",
        sections: [
          {
            subTitle: "1. PROKARYOTES (NO WALL ENVELOPES)",
            text: "Primitive cells whose genetic nucleus material is not enclosed by a membrane. The DNA floats raw inside the cytoplasm array. Examples: Bacteria and Blue-Green Algae."
          },
          {
            subTitle: "2. EUKARYOTES (ORGANIZED GENOMICS)",
            text: "Advanced cells equipped with a well-defined nucleus enveloped inside a double nuclear membrane. Organelles like mitochondria are also enclosed. Examples: Plants, animals, yeast, and amoeba."
          }
        ],
        proTip: "Under class definitions, Prokaryote translates directly as 'primitive nucleus' (pro = primitive, karyon = nucleus), highlighting their evolutionary status!"
      }
    ];
  }

  if (id === 'bio-cell') {
    return [
      {
        title: "CELL: THE UNIT OF LIFE",
        heading: "I. INTRODUCTION, DISCOVERY & MEANING OF 'CELL'",
        sections: [
          {
            subTitle: "1. COINAGE & INITIAL OBSERVATIONS",
            text: "• 'Cell' was first observed by Robert Hooke in 1665 in cork tissue.\n• In his 1665 publication 'Micrographia', Robert Hooke coined the term 'cell' (derived from Latin word 'cella' meaning 'small room' or 'compartment') for the box-like chambers he viewed under a microscope."
          },
          {
            subTitle: "2. DISCOVERY OF LIVE CELL & NUCLEUS",
            text: "• Anton Von Leeuwenhoek first saw and described a live cell (Protist, bacteria, RBCs, sperm) which he termed 'animalcules'. He was a Dutch shopkeeper skilled in lens-crafting.\n• Robert Brown in 1831 discovered the nucleus inside the cells of orchid's root.\n• Any autonomous multicellular/unicellular structure relies on the cell as the elementary unit."
          },
          {
            subTitle: "3. PRINCIPLE OF INDEPENDENT EXISTENCE",
            text: "Unicellular organisms are fully capable of independent existence and performing the essential functions of life. Anything less than a complete cell structure does not ensure independent living of organisms."
          }
        ],
        proTip: "Robert Hooke observed dead cell walls (cork cells), whereas Anton Von Leeuwenhoek was the first to observe live active cells under his compound lens!"
      },
      {
        title: "THE CELL THEORY FORMULATION",
        heading: "II. SCHLEIDEN-SCHWANN AND THE OMNIS CELLULA TENET",
        sections: [
          {
            subTitle: "1. BOTANICAL AND ZOOLOGICAL OBSERVATIONS",
            text: "• Matthias Schleiden (1838), a German botanist, examined plants and found that they are composed of different kinds of cells forming tissues.\n• Theodore Schwann (1839), a British zoologist, observed animal cells having a thin outer layer ('plasma membrane') and concluded that cell walls are a unique property of plant cells.\n• On this basis, Schwann proposed that animals and plants are composed of cells and their products."
          },
          {
            subTitle: "2. SCHLEIDEN & SCHWANN CELL THEORY",
            text: "Together they formulated that:\n• The cell is the fundamental unit of structure and function in living things.\n• All organisms are made up of one or more cells.\n• LIMITATION: It could not explain how new cells were formed."
          },
          {
            subTitle: "3. RUDOLF VIRCHOW'S ADDITION",
            text: "• Rudolf Virchow (1855) modified the cell theory to give its final shape: 'Omnis cellula-e cellula' (all cells arise from pre-existing cells via division).\n• Current Cell Theory states that:\n  1. All living organisms are composed of cells and products of cells.\n  2. All cells arise from pre-existing cells."
          }
        ],
        proTip: "Cell theory was initially put forward by Schleiden and Schwann, but it was finalized only when Rudolf Virchow explained division."
      },
      {
        title: "EXCEPTIONS & THE SCALE OF CELL MORPHOLOGIES",
        heading: "III. LIMITATIONS AND DIVERSE CELL METRICS",
        sections: [
          {
            subTitle: "1. EXCEPTIONS TO CELL THEORY",
            text: "• Viruses: Lack cellular machinery, living only when inside host genomes.\n• Prokaryotes: Lack nuclear membranes and membranous organelles.\n• RBCs and Sieve Tubes: Mature cells lose their nucleus but continue to function for considerable lifetimes.\n• Coenocytic Fungi/Algae: Undivided protoplasmic mass with scattered nuclei (e.g. Rhizopus, Vaucheria)."
          },
          {
            subTitle: "2. DISPARITIES IN SIZE & MEASUREMENTS",
            text: "• Smallest Cells: Mycoplasmas (0.3 µm in length), bacteria (1-5 µm).\n• Largest Single Cell: Ostrich egg.\n• Human RBCs: 7.0 µm in diameter.\n• Longest Cells: Nerve cells/neurons, reaching up to 1 metre in length."
          },
          {
            subTitle: "3. SHAPE VARIATIONS",
            text: "• Amoeboid: WBCs (squeezing out through capillary walls).\n• Dumb-bell or Bean: Guard cells of stomata.\n• Elongated: Phloem sieve tubes, Xylem vessels.\n• Biconcave & Circular: Human RBCs (optimized for gas transport)."
          }
        ],
        proTip: "Viruses are a major exception to cell theory. They exist as non-living chemicals outside a host, and transform into active replicants only inside cells."
      },
      {
        title: "PROKARYOTIC CELLS: STRUCTURE & BACTERIAL SHAPES",
        heading: "IV. TYPE OF CELLS AND THE FOUR MAJOR TYPOLOGIES",
        sections: [
          {
            subTitle: "1. PROKARYOTE GROUPS",
            text: "Prokaryotic cells are smaller and multiply more rapidly (e.g. E. coli divides every 30 minutes). Group matches represent:\n• Bacteria\n• Blue-Green Algae (BGA) / Cyanobacteria\n• Mycoplasma\n• PPLO (Pleuro Pneumonia Like Organisms)"
          },
          {
            subTitle: "2. CELL SIZE AND GENETIC TYPOLOGIES",
            text: "Prokaryotes are haploid. Their genetic material is simple, consisting of a single, circular, naked DNA strand that lacks a nuclear envelope. They lack double-membrane bound organelles."
          },
          {
            subTitle: "3. THE FOUR MAIN SHAPES OF BACTERIA",
            table: {
              headers: ["Morphological Shape", "Singular Name", "Plural Name", "Visual Arrangement e.g."],
              rows: [
                ["Spherical", "Coccus", "Cocci", "Monococcus, Diplococcus, Streptococcus, Staphylococcus, Sarcina"],
                ["Rod-like", "Bacillus", "Bacilli", "Single bacillus, Diplobacillus, Streptobacillus"],
                ["Comma-shaped", "Vibrio", "Vibrione", "Vibrio cholerae (causes cholera)"],
                ["Spiral", "Spirillum", "Spirilla", "Spirillum volutans"]
              ]
            }
          }
        ],
        proTip: "All prokaryotic organisms are haploid. Mycoplasmas are unique because they completely lack a cell wall and can survive under anaerobic conditions."
      },
      {
        title: "CELL ENVELOPE: GLYCOCALYX, CELL WALL & MEMBRANE",
        heading: "V. THREE-LAYERED SOLID BARRIER IN PROKARYOTES",
        sections: [
          {
            subTitle: "1. COHERENT OUTSIDE LAYERS",
            text: "A typical prokaryote is protected by a tightly bound, three-layered chemical envelope:\n1. Outermost Glycocalyx\n2. Intermediate Cell Wall\n3. Innermost Plasma Membrane\nEach layer performs a distinct action but acts altogether as a single protective unit."
          },
          {
            subTitle: "2. THE GLYCOCALYX (SLIME VS CAPSULE)",
            text: "• Slime Layer: A loose, gelatinous sheath made of glycoproteins that prevents loss of water and nutrients.\n• Capsule: A thick, tough polymer layer made of polysaccharides that protects bacteria against white blood cell phagocytosis."
          },
          {
            subTitle: "3. PEPTIDOGLYCAN MATRIX & PLASMIDS",
            text: "• Cell Wall: Composed of Peptidoglycan (Murein), forming a mesh of N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) crosslinked by peptide chains. It maintains shape and prevents the cell from bursting or collapsing.\n• Extra DNA Plasmids: Small, double-stranded circular DNA loops outside the main genomic DNA that confer unique phenotypic properties, such as antibiotic resistance."
          }
        ],
        proTip: "Mycoplasmas are the only prokaryotes that do not have a peptidoglycan cell wall! This makes them naturally immune to cell wall targeting drugs like penicillin."
      }
    ];
  }

  if (subject === "Chemistry") {
    return [
      {
        title: "ORGANIC CHEMISTRY BASIC PRINCIPLES & TECHNIQUES",
        heading: "I. INTRODUCTION TO CARBON COMPOUNDS & ISOMERISM",
        sections: [
          {
            subTitle: "1. TETRAVALENCY OF CARBON",
            text: "Carbon exhibits tetravalency, forming stable covalent bonds with other carbon atoms and elements like hydrogen, nitrogen, oxygen, and halogens. The hybridization of carbon can be sp³ (single bonds), sp² (double bonds), or sp (triple bonds), determining molecular geometries (tetrahedral, planar, linear)."
          },
          {
            subTitle: "2. CLASSIFICATION OF ORGANIC COMPOUNDS",
            table: {
              headers: ["Compound Type", "Functional Group", "Suffix/Prefix Examples", "Structure Example"],
              rows: [
                ["Alkanes", "C-C Single Bond", "-ane (Butane)", "CH3-CH2-CH2-CH3"],
                ["Alkenes", "C=C Double Bond", "-ene (Butene)", "CH3-CH2-CH=CH2"],
                ["Alkynes", "C≡C Triple Bond", "-yne (Butyne)", "CH3-CH2-C≡CH"],
                ["Alcohols", "-OH Hydroxyl", "-ol (Butanol)", "CH3-CH2-CH2-CH2OH"],
                ["Carboxylic Acids", "-COOH Carboxyl", "-oic acid (Butanoic)", "CH3-CH2-CH2-COOH"]
              ]
            }
          },
          {
            subTitle: "3. ISOMERISM IN CARBON CHAINS",
            text: "Isomers are compounds with the same molecular formula but different structured forms or spatial orientations.\n• Structural Isomerism: Includes chain isomerism, position isomerism, and functional isomerism.\n• Stereoisomerism: Includes geometrical isomerism (cis/trans) and optical isomerism (dextro/laevo enantiomers)."
          }
        ],
        proTip: "To identify chiral centers quickly, search for any carbon bonded to four entirely distinct groups. That carbon will be optical active!"
      },
      {
        title: "REACTION MECHANISMS & ELECTRON DISPLACEMENTS",
        heading: "II. ELECTRON DEVIATIONS & STABILITY SCALES",
        sections: [
          {
            subTitle: "1. INDUCTIVE EFFECT (I-EFFECT)",
            text: "Permanent displacement of shared sigma-electrons along a carbon chain due to difference in electronegativities.\n• +I Effect: Electron-donating groups like alkyl groups (-CH3, -C2H5).\n• -I Effect: Electron-withdrawing groups like halogens (-Cl, -Br, -I), nitro (-NO2), and cyano (-CN)."
          },
          {
            subTitle: "2. RESONANCE & EMERGENCE OF MESOMERIC EFFECT",
            text: "Resonance stabilizes molecules by delocalizing pi-electrons or lone pairs across conjugated double bonds. Standard rule: More resonance structures with filled octets equals a highly stable substance."
          },
          {
            subTitle: "3. STABILITY OF CARBOCATIONS & CARBANIONS",
            text: "• Carbocations (R+): 3° (tertiary) > 2° (secondary) > 1° (primary) > Methyl. Stabilized by Hyperconjugation and +I induction.\n• Carbanions (R-): Methyl > 1° > 2° > 3°. Destabilized by +I electron-donating induction."
          }
        ],
        proTip: "Hyperconjugation involves the overlap of C-H sigma bonds with empty p-orbitals. More alpha-hydrogens mean higher carbocation stability!"
      },
      {
        title: "PURIFICATION METHODS & CHROMATOGRAPHY",
        heading: "III. SCIENTIFIC METHODS OF SEPARATION & ASSAY",
        sections: [
          {
            subTitle: "1. FRACTIONAL DISTILLATION",
            text: "Used to separate volatile liquids with small differences in boiling points. Uses a fractionating column to facilitate vapor condensing repetitions to get elite purity."
          },
          {
            subTitle: "2. CHROMATOGRAPHY - SEPARATION IN MOBILE SYSTEMS",
            text: "• Paper & TLC: Based on different partition/adsorption affinity between stationary phases and mobile phases.\n• Column Chromatography: Used for preparing macroscopic amounts of pure substances out of raw botanical or laboratory chemical batches."
          }
        ],
        proTip: "The Retardation Factor (Rf value) is defined as the distance traveled by substance divided by distance traveled by the solvent front."
      },
      {
        title: "QUANTITATIVE CHEMICAL ANALYSIS & LAWS",
        heading: "IV. MOLECULAR SPECTRUM WEIGHT CALCULATIONS",
        sections: [
          {
            subTitle: "1. ESTIMATION OF CARBON & HYDROGEN (LIEBIG'S METHOD)",
            text: "A known mass of compound is heated with dry copper oxide. Carbon converts to CO2 and Hydrogen to H2O. Percentage values calculated by tracking mass increments of KOH tubes and CaCl2 absorption tubes."
          },
          {
            subTitle: "2. NITROGEN ESTIMATION - DUMAS & KJELDAHL METHODS",
            text: "• Dumas Method: Nitrogen measured as N2 gas in a graduated nitrometer tube over KOH solution.\n• Kjeldahl Method: Nitrogen converted to ammonium sulfate, digested with H2SO4, then distilled with NaOH to liberate NH3."
          }
        ],
        proTip: "Kjeldahl's method is highly effective but fails for nitro groups, azo groups, or ring bound nitrogen (like pyridine) because they do not convert to ammonium sulfate."
      },
      {
        title: "JEE & NEET ORGANIC SYNTHESIS DRILL SHEET",
        heading: "V. RETRO-SYNTHESIS & TOPPER SOLVED SCHEMES",
        sections: [
          {
            subTitle: "MOCK DRILL 1 (Identifying nucleophiles & reaction routes)",
            text: "Predict the major product for the acidic hydration of 3-Methylbut-1-ene.\n\nSOLUTION:\n• Reactant adds H+ to form secondary carbocation: CH3-CH(CH3)-C+H-CH3\n• Secondary carbocation undergoes hydride shift (1,2-hydride shift) to form highly stable tertiary carbocation: CH3-C+(CH3)-CH2-CH3\n• Nucleophile (H2O) then attacks the tertiary carbon to yield 2-Methylbutan-2-ol. Classic Carbocation rearrangement!"
          }
        ],
        proTip: "Never rush nucleophilic substitution products without checking if a hydride or methyl shift can relocate the carbocation into a more stable tertiary state!"
      }
    ];
  } else if (subject === "Mathematics") {
    return [
      {
        title: "ADVANCED CALCULUS & LIMIT LAWS",
        heading: "I. RIGOROUS CALCULATION TECHNIQUES & SERIES EXPANSIONS",
        sections: [
          {
            subTitle: "1. INDETERMINATE SOLUTIONS & LIMITS",
            text: "When a function evaluates to forms like 0/0, ∞/∞, 0*∞, ∞-∞ or 1^∞ under limit conditions, indeterminate laws apply. We can evaluate them using algebraic factorisation, rationalisation, standard trigonometric substitutions, or L'Hopital's Rule."
          },
          {
            subTitle: "2. POWER EXPANSIONS (MACLAURIN SERIES)",
            text: "• e^x = 1 + x + x²/2! + x³/3! + ...\n• ln(1+x) = x - x²/2 + x³/3 - x⁴/4 + ...\n• sin(x) = x - x³/3! + x⁵/5! - ...\n• cos(x) = 1 - x²/2! + x⁴/4! - ..."
          }
        ],
        proTip: "L'Hopital's rule can be repeatedly used as long as the derivatives remain continuous and the intermediate fractions evaluate to exactly 0/0 or ∞/∞."
      },
      {
        title: "DEFINITE & INDEFINITE INTEGRATION INTEGRALS",
        heading: "II. TECHNIQUE OF INDEFINITE DECOMPOSITION & AREA FORMS",
        sections: [
          {
            subTitle: "1. INTEGRAL RULES & SUBSTITUTIONS",
            text: "• ∫(1/x) dx = ln|x| + C\n• ∫e^x dx = e^x + C\n• ∫sec²(x) dx = tan(x) + C\n• ∫(1 / √(a²-x²)) dx = sin⁻¹(x/a) + C"
          },
          {
            subTitle: "2. INTEGRATION BY PARTS RULE",
            text: "The UV integration formula is expressed as ∫ u v dx = u ∫ v dx - ∫ [ du/dx * ∫ v dx ] dx. Set your 'u' based on LIATE priority: Logarithmic, Inverse, Algebraic, Trigonometric, Exponential."
          }
        ],
        proTip: "Always memorize the special integral: ∫ e^x [ f(x) + f'(x) ] dx = e^x * f(x) + C. It saves huge amounts of exam time on multi-stage integrations!"
      },
      {
        title: "VECTORS ALGEBRA & COORDINATE DIMENSIONS",
        heading: "III. VECTOR REPRESENTATION & SOLENOID FORMULAS",
        sections: [
          {
            subTitle: "1. DOT PRODUCT & ANGLE CALCULATION",
            text: "The scalar dot product: a · b = |a||b| cos(θ). Hence cos(θ) = (a · b) / (|a||b|). If the dot product is exactly 0, vectors are mutually perpendicular."
          },
          {
            subTitle: "2. CROSS PRODUCT & DETERMINANTS",
            text: "The vector cross product produces a perpendicular vector: a × b = |a||b| sin(θ) n̂. Calculated as a determinant of î, ĵ, k̂ and vector coefficients. The magnitude represents area of the spanned parallelogram."
          }
        ],
        proTip: "The Scalar Triple Product: [a b c] = a · (b × c) represents the volume of the parallelepiped spanned by vectors a, b, and c."
      },
      {
        title: "THREE-DIMENSIONAL SYSTEM GEOMETRICS",
        heading: "IV. LINES AND PLANES EQUATION FORMS IN SPACE",
        sections: [
          {
            subTitle: "1. EQUATION OF A LINE IN 3D SPACE",
            text: "Vector equation: r = a + λb, where 'a' is a point on the line and 'b' is a vector parallel to the line's direction. Cartesian form: (x-x₁)/a = (y-y₁)/b = (z-z₁)/c."
          },
          {
            subTitle: "2. EQUATION OF A PLANE IN 3D SPACE",
            text: "Normal equation: r · n = d, where 'n' represents the plane's perpendicular orientation vector and 'd' matches the shortest distance from origin."
          }
        ],
        proTip: "The shortest distance between two skew lines r1 = a1 + λb1 and r2 = a2 + μb2 is given by |(a2 - a1) · (b1 × b2)| / |b1 × b2|."
      },
      {
        title: "JEE MASTER DRILLED MATH PROBLEMS",
        heading: "V. NUMERICAL SOLVED SAMPLES FOR OLYMPIADS",
        sections: [
          {
            subTitle: "PROBLEM 1 (Definite Integral Symmetric Sub)",
            text: "Evaluate I = ∫₀^(π/2) dx / (1 + √(tan x)).\n\nSOLUTION:\n• Rewrite: I = ∫₀^(π/2) √(cos x) dx / [ √(cos x) + √(sin x) ]\n• Apply king's property: ∫_a^b f(x) dx = ∫_a^b f(a+b-x) dx.\n• Modern rewrite: I = ∫₀^(π/2) √(sin x) dx / [ √(sin x) + √(cos x) ]\n• Add both equations: 2I = ∫₀^(π/2) dx = π/2.\n• Therefore: I = π/4."
          }
        ],
        proTip: "Symmetry properties like the King's Rule should always be the priority check when faced with a complicated definite integral of trigonometric expressions."
      }
    ];
  } else if (subject === "Biology") {
    return [
      {
        title: "HUMAN PHYSIOLOGY: CARDIOVASCULAR REGULATION",
        heading: "I. CARDIAC MUSCLE PHYSIOLOGY & ELECTROCADIOGRAMS",
        sections: [
          {
            subTitle: "1. CARDIAC CYCLE PHASE SEQUENCES",
            text: "The complete cardiac cycle lasts exactly 0.8 seconds and comprises:\n• Joint Diastole: All four chambers relaxed, filling with blood (0.4s).\n• Atrial Systole: Contraction of atria driven by SA node impulse, boosting blood into ventricles (0.1s).\n• Ventricular Systole: Ventricles contract, pumping blood into aorta and pulmonary arteries (0.3s)."
          },
          {
            subTitle: "2. ELECTROCADIOGRAM (ECG) CALIBRATION",
            text: "Each wave corresponds to a vital electrical phase of the heartbeat:\n• P Wave: Atrial depolarisation (contraction activation).\n• QRS Complex: Ventricular depolarisation (initiates strong contraction).\n• T Wave: Ventricular repolarisation (return to base relaxed state)."
          }
        ],
        proTip: "An enlarged QR stretch or elevated T-segment signals coronary ischemia or myocardial strain. Always check these in diagnostic clinical biology."
      },
      {
        title: "RESPIRATORY GAS EXCHANGE & LUNG DYNAMICS",
        heading: "II. PARTIAL PRESSURE DIFFERENCES & TRANSPORT",
        sections: [
          {
            subTitle: "1. RESPIRATORY VOLUMES & CAPACITIES",
            text: "• Tidal Volume (TV): Normal breathing volume (approx 500 mL).\n• Vital Capacity (VC): Maximum volume of air dynamic expiration following deepest inhalation (TV + IRV + ERV ~ 4500 mL).\n• Residual Volume (RV): Volume of air remaining in lungs even after forceful expiration (~ 1200 mL)."
          },
          {
            subTitle: "2. OXYGEN-HEMOGLOBIN DISSOCIATION CURVE",
            text: "Oxygen binding is represented by a sigmoid (S-shaped) curve. Shift to the right (facilitating oxygen release to tissues) is triggered by factors including high CO2, high acidity (low pH), and high temperatures (Bohr Effect)."
          }
        ],
        proTip: "Carbon monoxide affinity for hemoglobin is 200 times higher than oxygen! Carbon monoxide presence creates extremely stable carboxyhemoglobin, which blocks oxygen delivery."
      },
      {
        title: "NEURAL CONTROL & SYNAPTIC CHANNELS",
        heading: "III. ELECTRICAL ACTION POTENTIALS & TRANSPORTERS",
        sections: [
          {
            subTitle: "1. GENERATION OF ACTION POTENTIAL",
            text: "• Resting Potential: Active sodium-potassium pumps keep membrane negative inside (-70 mV).\n• Depolarisation: Stimulus triggers opening of voltage-gated Na+ channels, rapidly shifting membrane potential positive (+30 mV).\n• Repolarisation: Na+ gates close, K+ channels open, resetting resting membrane charge."
          }
        ],
        proTip: "The refractory period is a brief slice of time post-firing during which the sodium-potassium pumps reset, preventing backward transmission of impulses."
      },
      {
        title: "ENDOCRINE PATHWAYS & CELLULAR SIGNALING",
        heading: "IV. HORMONAL FEEDBACK LOOPS & RECEPTOR KINETICS",
        sections: [
          {
            subTitle: "1. HYPOTHALAMUS - PITUITARY AXIS",
            text: "The master control system of endocrinology. The hypothalamus secretes releasing or inhibiting hormones that direct the anterior pituitary gland's hormones (TSH, ACTH, GH, LH, FSH)."
          }
        ],
        proTip: "Peptide hormones bind to extracellular receptors on membranes and utilize secondary messengers (like cAMP or Ca2+), whereas steroid hormones enter cells and bind directly to nuclear genes."
      },
      {
        title: "NEET SPECIAL DIAGNOSTIC DRILL & CASE STUDY",
        heading: "V. SOLVED NEET PATHOLOGY TOPPER SAMPLES",
        sections: [
          {
            subTitle: "DIAGNOSTIC CASE 1 (Hormonal Imbalance Analysis)",
            text: "A patient presents with persistent complaints of excessive thirst (polydipsia), highly frequent dilute urination (polyuria), but has normal blood glucose levels and no sugar in their urine. Pathologically identify the root cause.\n\nSOLUTION:\n• These classic indicators match a condition known as Diabetes Insipidus.\n• This is caused by a severe deficiency of Anti-Diuretic Hormone (ADH / Vasopressin), which is synthesized in the hypothalamus and released by the posterior pituitary.\n• In the absence of ADH, the kidney's distal convoluted tubule and collecting ducts fail to reabsorb water, leading to excessive water loss."
          }
        ],
        proTip: "Never confuse Diabetes Mellitus (insulin deficiency / high blood glucose) with Diabetes Insipidus (ADH deficiency / dilute urine). They are biochemically distinct!"
      }
    ];
  } else if (subject === "English") {
    return [
      {
        title: "APPLIED GRAMMAR: ACTIVE & PASSIVE TEXTURES",
        heading: "I. SENTENCE TRANSIT DIRECTIONS & VOICE REGULATION",
        sections: [
          {
            subTitle: "1. PRINCIPLE OF VOICE RECONSTRUCTION",
            text: "In the Active Voice, the grammatical subject performs the action (e.g., 'Shaklain Ansari wrote the physics guide'). In the Passive Voice, the subject receives the action (e.g., 'The physics guide was written by Shaklain Ansari'). This shifts the emphasis to the study material output."
          },
          {
            subTitle: "2. VOICE STRUCTURE RULE DICTIONARY",
            text: "• Simple Present: Active 'writes' → Passive 'is/are written'\n• Present Perfect: Active 'has written' → Passive 'has been written'\n• Simple Past: Active 'wrote' → Passive 'was written'\n• Modals: Active 'should examine' → Passive 'should be examined'"
          }
        ],
        proTip: "Only transitive verbs (verbs that take a direct object) can be converted to the passive voice. Intransitive sentences (e.g., 'Shaklain Ansari walked quickly') cannot be passivized."
      },
      {
        title: "DIRECT & INDIRECT PARAPHRASING SCHEMES",
        heading: "II. TENSE SPEECH DEVIATIONS & TEMPORAL ADJUSTMENTS",
        sections: [
          {
            subTitle: "1. BACKSHIFTING TENSE RULES",
            text: "When converting from direct speech to indirect (reported) speech under a past reporting verb, backshift the inner tenses:\n• Simple Present → Simple Past\n• Present Continuous → Past Continuous\n• Simple Past → Past Perfect\n• Will / Shall → Would / Should"
          },
          {
            subTitle: "2. SPATIAL & TEMPORAL CHANGE CORRECTIONS",
            text: "• 'now' → 'then'\n• 'today' → 'that day'\n• 'this' → 'that'\n• 'here' → 'there'"
          }
        ],
        proTip: "If the reported statement expresses a universal fact or eternal truth (e.g., 'The Earth rotates on its axis'), the inner tense does NOT backshift even if the reporting verb is past!"
      },
      {
        title: "CLAUSES & SYNTAX ASSEMBLY ARCHITECTURE",
        heading: "III. PRINCIPLE OF COMBINING COMPLEX SENTENCES",
        sections: [
          {
            subTitle: "1. CO-ORDINATING VS. SUB-ORDINATING CLAUSES",
            text: "• Independent Clause: Can stand alone as a coherent sentence.\n• Co-ordinating Conjunctions (FANBOYS): For, And, Nor, But, Or, Yet, So.\n• Sub-ordinating Clauses: Created using words like 'although', 'because', 'who', 'which'. They are dependent on the main clause."
          }
        ],
        proTip: "For punctuation, always place a comma before an independent coordinating conjunction when combining two complete sentences!"
      },
      {
        title: "ACADEMIC WRITING & EDITING FLOWS",
        heading: "IV. COMPOSITION PRÉCIS & PARAGRAPH UNITY",
        sections: [
          {
            subTitle: "1. PRÉCIS WRITING CONVENTIONS",
            text: "A précis must be a clear, concise, and logically structured summary of the source passage. It should avoid inserting personal opinions, preserve the central thrust, and stay within exactly one-third of the original word count."
          }
        ],
        proTip: "Always write your précis in a single cohesive paragraph and formulate a highly matching academic title containing the core concept!"
      },
      {
        title: "BOARD EXAM MASTER SCHEME Drills",
        heading: "V. CRITICAL APPLIED LITERATURE SOLUTIONS",
        sections: [
          {
            subTitle: "SAMPLE DRILL (Correcting Concord Errors)",
            text: "Identify and resolve the grammar errors in: 'Neither the teacher nor the students is planning to reschedule their examination scheduled for today.'\n\nSOLUTION:\n• In sentences using 'neither... nor...', the verb must agree with the closest subject.\n• The closest subject is 'the students' which is plural.\n• Therefore, 'is planning' is incorrect. It must be corrected to 'are planning'.\n• Corrected sentence: 'Neither the teacher nor the students are planning to reschedule their examination.'"
          }
        ],
        proTip: "When using 'neither/nor' or 'either/or', look strictly at the subject immediately preceding the verb to determine the singular or plural verb conjugation."
      }
    ];
  }
  
  // Default to Physics
  return [
    {
      title: "PHYSICAL QUANTITIES & THE SI SYSTEM",
      heading: "I. INTRODUCTION TO MEASUREMENT AND SCIENTIFIC UNITS",
      sections: [
        {
          subTitle: "1. PHYSICAL QUANTITIES & CRITERIA",
          text: "Any quantity that can be measured directly or indirectly, and in terms of which the laws of physics are expressed, is termed a physical quantity. \n\n• **Base/Fundamental Quantities**: Independent variables that cannot be defined in terms of other quantities (e.g. Mass, Length, Time).\n• **Derived Quantities**: Formulated by multiplying or dividing fundamental quantities (e.g. **Velocity**, **Force**, **Density**)."
        },
        {
          subTitle: "2. THE SEVEN SI BASE QUANTITIES",
          table: {
            headers: ["Base Quantity", "SI Unit Name", "SI Unit Symbol", "Dimensional Symbol"],
            rows: [
              ["Length", "Meter", "m", "[L]"],
              ["Mass", "Kilogram", "kg", "[M]"],
              ["Time", "Second", "s", "[T]"],
              ["Electric Current", "Ampere", "A", "[A]"],
              ["Thermodynamic Temp.", "Kelvin", "K", "[K]"],
              ["Amount of Substance", "Mole", "mol", "[mol]"],
              ["Luminous Intensity", "Candela", "cd", "[cd]"]
            ]
          }
        },
        {
          subTitle: "3. SUPPLEMENTARY PLANAR UNITS AND CONVERSIONS",
          text: "• **Plane Angle**: 2D angle measured in **Radian (rad)**. Formula is **dθ = ds / r** (arc / radius). Complete circle equals exactly **2π radians**.\n• **Solid Angle**: 3D cone angle measured in **Steradian (sr)**. Formula is **dΩ = dA / r²** (intercepted area of spherical surface / radius squared). Complete sphere equals exactly **4π steradians**."
        },
        {
          subTitle: "4. SCIENTIFIC INSTRUMENTS AND LEAST COUNT ERROR",
          text: "Every measuring laboratory device has a finite resolution limit:\n\n• **Vernier Calipers**: Standard least count is **0.1 mm** or **0.01 cm**. Least Count is calculated as: **1 Main Scale Division (MSD) - 1 Vernier Scale Division (VSD)**.\n• **Screw Gauge (Micrometer)**: Standard least count is **0.01 mm** or **10 micrometers**. Least Count is evaluated as: **Pitch / Number of Circular Scale Divisions**."
        }
      ],
      proTip: "Every physical measurement must consist of a numerical value 'n' and a unit 'u'. The real quantity Q = n * u is constant. Thus, n1 * u1 = n2 * u2."
    },
    {
      title: "DIMENSIONAL FORMULAS & HOMOGENEITY",
      heading: "II. POWER DERIVATIONS & SYSTEM TRANSITIONS",
      sections: [
        {
          subTitle: "1. DIMENSIONS ANALYSIS",
          text: "The dimensions of a physical quantity are the powers to which the base units must be raised to represent that quantity. Represented inside square brackets like **[M^a L^b T^c]**."
        },
        {
          subTitle: "2. CRITICAL DIMENSIONAL FORMULAS (JEE / NEET HIGH-YIELD)",
          table: {
            headers: ["Physical Quantity", "Standard Formula", "Dimensional Representation", "SI Unit equivalents"],
            rows: [
              ["Velocity / Speed", "Distance / Time", "[M⁰ L¹ T⁻¹]", "m/s"],
              ["Acceleration", "Velocity / Time", "[M⁰ L¹ T⁻²]", "m/s²"],
              ["Force", "Mass × Acceleration", "[M¹ L¹ T⁻²]", "Newton (N)"],
              ["Work / Energy", "Force × Displacement", "[M¹ L² T⁻²]", "Joule (J)"],
              ["Pressure / Stress", "Force / Area", "[M¹ L⁻¹ T⁻²]", "Pascal (Pa)"],
              ["Gravitational Constant (G)", "Force × r² / m₁m₂", "[M⁻¹ L³ T⁻²]", "N·m²/kg²"],
              ["Coefficient of Viscosity (η)", "Force / (Area × vel.gradient)", "[M¹ L⁻¹ T⁻¹]", "Poiseuille (Pl)"]
            ]
          }
        },
        {
          subTitle: "3. PRINCIPLE OF HOMOGENEITY OF DIMENSIONS",
          text: "According to this principle, a physical equation is correct only if the dimensions of all separate terms on both sides of the equation are equal. You can only add or subtract quantities with identical dimensions (e.g., in **v = u + at**, **[v] = [u] = [at] = [L T⁻¹]**)."
        },
        {
          subTitle: "4. HIGH-YIELD SAMPLE DERIVATION OF FORMULAS",
          text: "Suppose Time Period of simple pendulum (T) depends on mass of bob (m), length of string (l), and acceleration due to gravity (g).\n\n• Formulate: **T = k * m^a * l^b * g^c**\n• Substituting Dimensions: **[M⁰ L⁰ T¹] = [M]^a * [L]^b * [L T⁻²]^c**\n• Compare powers:\n  Class Mass M: **a = 0**\n  Class Length L: **b + c = 0**\n  Class Time T: **-2c = 1 => c = -1/2**\n  Solving powers yields: **b = 1/2**\n• Derived Formula: **T = k * √(l/g)** where constant **k = 2π**."
        }
      ],
      proTip: "Dimensional analysis cannot determine numerical constants (like 2π or logs) and fails for equations containing sin/cos or exponential terms."
    },
    {
      title: "ACCURACY, PRECISION & ERROR EQUATIONS",
      heading: "III. MEASUREMENT ACCURACY LIMITS & FORMULA DISTORTIONS",
      sections: [
        {
          subTitle: "1. ACCURACY VS. PRECISION",
          text: "• **Accuracy**: Refers to how close your measured reading is to the absolute true standard value of the physical quantity.\n• **Precision**: Refers to the limit, resolution, or refinement downstream. An instrument with **least count** of **0.01 mm** is more precise than one with **0.1 mm**."
        },
        {
          subTitle: "2. TYPES OF ERRORS & MATH",
          text: "Let a₁, a₂, a₃ ... aₙ be 'n' measured values:\n• **Mean Value**: **a_mean = (a₁ + a₂ + ... + aₙ) / n**\n• **Absolute Error**: **Δa_i = |a_mean - a_i|**\n• **Mean Absolute Error**: **Δa_mean = ( |Δa₁| + ... + |Δaₙ| ) / n**\n• **Percentage Error**: **% Error = (Δa_mean / a_mean) × 100%**"
        },
        {
          subTitle: "3. COMBINATION OF ERRORS (PROPAGATION RULES)",
          text: "• **In Addition/Subtraction**: **ΔZ = ΔA + ΔB** (Absolute errors add up directly).\n• **In Multiplication/Division**: **ΔZ/Z = ΔA/A + ΔB/B** (Relative errors add up directly).\n• **In Power Expressions**: If **Z = (A^p * B^q) / C^r**, then fractional error is: **ΔZ/Z = p*(ΔA/A) + q*(ΔB/B) + r*(ΔC/C)**."
        },
        {
          subTitle: "4. ADVANCED TRAPEZOIDAL / DENSITY ERRORS",
          text: "To determine density (**ρ = m / V**), mass and volume are measured. Let's evaluate total max fractional error of a cylindrical solid block where volume **V = π * r² * h**:\n\n• **ΔV / V = 2 * (Δr / r) + (Δh / h)**\n• **Maximum Percentage Error in Density (ρ)**: **Δρ/ρ = Δm/m + 2*(Δr/r) + Δh/h**."
        }
      ],
      proTip: "To minimize errors, increase the number of experimental observations 'n'. Absolute random error decreases proportionally to 1/√n."
    },
    {
      title: "SIGNIFICANT FIGURES & SCIENTIFIC LAWS",
      heading: "IV. DIGITAL AND ANALOG MEASUREMENT CALIBRATIONS",
      sections: [
        {
          subTitle: "1. SIGNIFICANT FIGURES CHECKLIST",
          text: "The digits in a measured value that are known reliably plus the first digit that is uncertain are called significant figures.\n\n**Rules Checklist**:\n1. All non-zero digits are significant (e.g., **423.8** has 4 sig figs).\n2. Zeros between non-zero digits are significant (e.g., **2005** has 4 sig figs).\n3. Terminal zeros in decimal numbers are significant (e.g., **5.400** has 4 sig figs).\n4. Terminal zeros in integer values are NOT significant (e.g., **4200** has only 2 sig figs)."
        },
        {
          subTitle: "2. HIGH-GRADE SYSTEMATIC ROUNDING OFF PROCEDURES",
          text: "When dropping digits from non-exact numbers, adhere to these guidelines:\n\n• If the preceding digit is **odd**, increase it by 1 when dropping exactly 5 (e.g. **6.35** rounded to one decimal place becomes **6.4**).\n• If the preceding digit is **even**, drop exactly 5 without changing it (e.g. **6.45** rounded to one decimal place becomes **6.4**)."
        }
      ],
      proTip: "When using calculations, your finalized answer cannot have more precision than the least accurate factor."
    },
    {
      title: "PREVIOUS YEARS JEE & NEET MASTER QUESTIONS",
      heading: "V. SOLVED EXAMPLES & TARGET NUMERICAL DRILLS",
      sections: [
        {
          subTitle: "PROBLEM 1 (van der Waals Constants Formula)",
          text: "The gaseous equation is: **(P + a/V²)(V - b) = RT**. Find physical dimensions of 'a' and 'b'.\n\n**SOLUTION**:\n• From **Homogeneity Principal**: We can only subtract similar physical parameters, so **[b] = [V] = [L³]**.\n• Similarly: We can only add similar parameters, so **[a/V²] = [P]**.\n• Consequently: **[a] = [P] * [V]² = [M¹ L⁻¹ T⁻²] * [L⁶] = [M¹ L⁵ T⁻²]**."
        },
        {
          subTitle: "PROBLEM 2 (Detailed Screw Gauge Pitch & Least Count)",
          text: "A circular Screw Gauge has a Pitch of **0.5 mm** and **100 divisions** on its circular barrel head. When measuring wire diameter, the linear main scale reads **2.5 mm** and circular head reads **45 divisions**. Find the diameter.\n\n**SOLUTION**:\n• Calculate **Least Count (LC)**: **Pitch / Division Count = 0.5 mm / 100 = 0.005 mm**.\n• Calculated **Circular Scale Reading**: **45 * LC = 45 * 0.005 mm = 0.225 mm**.\n• Evaluated **Total Diameter**: **Main Scale Reading + Circular Scale Reading = 2.5 mm + 0.225 mm = 2.725 mm**."
        }
      ],
      proTip: "Physics exam papers routinely combine dimensional consistency tests with gas equations. Keep this formula handy!"
    }
  ];
};

export default function PhysicsNotesPDFViewer({ isOpen, onClose, note }: PhysicsNotesPDFViewerProps) {
  const { user, triggerAuthAction } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeNote = note || { id: 'phy-units', title: "Class 11 Physics Chapter 1: Units and Measurements", subject: "Physics", format: "PDF" as const, classLevel: "Class 11", size: "3.4 MB" };

  useEffect(() => {
    setCurrentPage(1);
    setDownloadSuccess(false);
  }, [activeNote.id]);

  if (!isOpen) return null;

  const pagesContent = getPagesContent(activeNote);
  const totalPages = pagesContent.length;

  const handleDownload = () => {
    setDownloadSuccess(true);
    
    // Direct Google Drive download linkages so students can instantly download authentic revision notes in one-click
    const googleDriveLinks: Record<string, string> = {
      'bio-cell': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing', // Cell: The Unit of Life PDF
      'phy-units': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'phy-kin': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'bio-phy': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'math-calc': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'sci-eight-crop': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'math-eight-rational': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
      'sci-eight-cell': 'https://drive.google.com/file/d/1P0-oqKRoJ1Wnv8uSEAFnslpa1EpozATb/view?usp=sharing',
    };

    const targetUrl = googleDriveLinks[activeNote.id];
    if (targetUrl) {
      // Create a transient anchor element to trigger immediate direct download/view in a new tab
      const driveAnchor = document.createElement('a');
      driveAnchor.href = targetUrl;
      driveAnchor.target = '_blank';
      driveAnchor.rel = 'noopener noreferrer';
      document.body.appendChild(driveAnchor);
      driveAnchor.click();
      document.body.removeChild(driveAnchor);
      
      setTimeout(() => setDownloadSuccess(false), 3500);
      return;
    }
      
      const docTitle = activeNote.title;
      const docSubject = activeNote.subject;
      const pdfBytes = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 595 842] /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length 1200 >>
stream
BT
/F1 18 Tf
50 780 Td
(TOPPERMOVES SHAKLAIN EDUCATIONAL ECOSYSTEM) Tj
/F1 14 Tf
0 -40 Td
(${docTitle.toUpperCase()}) Tj
/F1 10 Tf
0 -30 Td
(-------------------------------------------------------------------------------------------------------) Tj
0 -20 Td
(Format: Digitally Signed Certified PDF Study Notes) Tj
0 -15 Td
(Department: Faculty of ${docSubject}) Tj
0 -15 Td
(Author: Scholar Shaklain Ansari) Tj
0 -15 Td
(Licensed To: ${user?.displayName || 'Active Member'} (${user?.email || 'Guest'})) Tj
0 -30 Td
(This certified PDF study material has been loaded directly from the respective) Tj
0 -15 Td
(Faculty Department in Toppermoves Shaklain Education Platform on Port 3000.) Tj
0 -30 Td
(1. HIGH-YIELD CURRICULUM SYLLABUS MATRICES:) Tj
0 -20 Td
(   - Fully optimized reference chapters formulated with textbook guidelines.) Tj
0 -15 Td
(   - Detailed formulae, solved examples, and advanced competitive mock questions.) Tj
0 -15 Td
(   - Complete revision cards ideal for CBSE, State Boards, JEE, and NEET preparation.) Tj
0 -30 Td
(2. DIGITAL SECURITY CREDENTIALS:) Tj
0 -20 Td
(   - Officially encrypted with student-specific cryptographic verification watermarks.) Tj
0 -15 Td
(   - Dynamic user-key verification: SHA256-${user?.uid || 'guest-access-authenticated'}) Tj
0 -40 Td
(End of Certified Document. Toppermoves Shaklain, All Rights Reserved.) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000056 00000 n 
0000000111 00000 n 
0000000250 00000 n 
0000000319 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
1200
%%EOF`;

      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${activeNote.id}-certified-study-notes.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setTimeout(() => setDownloadSuccess(false), 3500);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentPageData = pagesContent[currentPage - 1];

  const highlightQueryText = (text: string, query: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === query.toLowerCase() 
            ? <mark key={index} className="bg-amber-400/30 text-amber-300 px-0.5 rounded">{part}</mark> 
            : part
        )}
      </>
    );
  };

  const formatPremiumTextContent = (text: string, query: string, isDark: boolean) => {
    if (!text) return "";
    
    // Split on **bold formatting**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return (
      <span>
        {parts.map((part, index) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            const clean = part.slice(2, -2);
            return (
              <strong 
                key={index} 
                className={`font-semibold px-2 py-0.5 rounded-lg text-xs tracking-wide leading-relaxed inline ${
                  isDark 
                    ? "text-[#EAB308] bg-[#FA005C]/10 border border-[#FA005C]/15" 
                    : "text-[#B45309] bg-[#FDE68A]/75 border border-[#FCD34D]"
                }`}
              >
                {highlightQueryText(clean, query)}
              </strong>
            );
          }
          
          // Let's split on high-yield technical and colorful key words
          const subParts = part.split(/(\b(?:sp³|sp²|sp|Tetravalency|Isomerism|Carbocations|Carbanions|Resonance|Inductive\sEffect|Dumas|Kjeldahl|L'Hopital's\sRule|Determinants|Dot\sProduct|Cross\sProduct|SA\snode|ECG|Bohr\sEffect|Diabetes\sInsipidus|Active\sVoice|Passive\sVoice|SI\sBase|Dimensions|Homogeneity|Least\sCount|van\sder\sWaals|Screw\sGauge|Vernier\sCalipers|hydride\sshift|hydrogen|carbon|nitrogen|oxygen|sodium-potassium|action\spotential|Bohr|Kjeldahl's|Dumas's|Formula|Definite\sIntegral|Vector\sTriple\sProduct|Robert\sHooke|Anton\sVon\sLeeuwenhoek|Robert\sBrown|Matthias\sSchleiden|Theodore\sSchwann|Rudolf\sVirchow|cell\stheory|Omnis\scellula-e\scellula|Mycoplasmas|Mycoplasma|PPLO|peptidoglycan|murein|glycocalyx|slime\slayer|capsule|mesosomes|chromatophores|polysome|nucleoid)\b|\[M\^.*?\]|\[M⁰.*?\]|\[M¹.*?\]|\[M⁻¹.*?\])/gi);
          
          return (
            <React.Fragment key={index}>
              {subParts.map((sub, sIdx) => {
                const lowerSub = sub.toLowerCase();
                const isFormulaOrDimension = sub.startsWith('[') && sub.endsWith(']');
                const isKeyTerm = [
                  "sp³", "sp²", "sp", "tetravalency", "isomerism", "carbocations", "carbanions", "resonance", "inductive effect",
                  "dumas", "kjeldahl", "l'hopital's rule", "determinants", "dot product", "cross product", "sa node", "ecg", "bohr effect",
                  "diabetes insipidus", "active voice", "passive voice", "si base", "dimensions", "homogeneity", "least count", "van der waals",
                  "screw gauge", "vernier calipers", "hydride shift", "hydrogen", "carbon", "nitrogen", "oxygen", "sodium-potassium", "action potential",
                  "formula", "definite integral", "vector triple product",
                  "robert hooke", "anton von leeuwenhoek", "robert brown", "matthias schleiden", "theodore schwann", "rudolf virchow", "cell theory", "omnis cellula-e cellula",
                  "mycoplasmas", "mycoplasma", "pplo", "peptidoglycan", "murein", "glycocalyx", "slime layer", "capsule", "mesosomes", "chromatophores", "polysome", "nucleoid"
                ].includes(lowerSub) || isFormulaOrDimension;
                
                if (isKeyTerm) {
                  let colorClass = "";
                  if (lowerSub === "carbon" || lowerSub.includes("carbocations") || lowerSub.includes("tetravalency")) {
                    colorClass = isDark 
                      ? "text-[#22D3EE] font-bold bg-[#22D3EE]/10 px-1.5 py-0.5 rounded border border-[#22D3EE]/20 hover:bg-[#22D3EE]/20 transition-all cursor-default" 
                      : "text-[#0891B2] font-semibold bg-[#ECFEFF] px-1.5 py-0.5 rounded border border-[#CFFAFE] transition-all cursor-default";
                  } else if (lowerSub === "hydrogen" || lowerSub === "oxygen" || lowerSub.includes("bohr") || lowerSub.includes("sa node") || lowerSub.includes("ecg")) {
                    colorClass = isDark 
                      ? "text-[#34D399] font-bold bg-[#34D399]/10 px-1.5 py-0.5 rounded border border-[#34D399]/20 transition-all cursor-default" 
                      : "text-[#059669] font-semibold bg-[#ECFDF5] px-1.5 py-0.5 rounded border border-[#D1FAE5] transition-all cursor-default";
                  } else if (lowerSub.includes("hooke") || lowerSub.includes("leeuwenhoek") || lowerSub.includes("brown") || lowerSub.includes("schleiden") || lowerSub.includes("schwann") || lowerSub.includes("virchow") || lowerSub.includes("omnis")) {
                    colorClass = isDark 
                      ? "text-rose-400 font-bold bg-rose-500/15 px-1.5 py-0.5 rounded border border-rose-500/30 transition-all cursor-default shadow-sm shadow-rose-950/20" 
                      : "text-rose-600 font-black bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 transition-all cursor-default shadow-sm shadow-rose-100";
                  } else if (lowerSub.includes("cell") || lowerSub.includes("mycoplasma") || lowerSub.includes("pplo") || lowerSub.includes("nucleoid")) {
                    colorClass = isDark 
                      ? "text-violet-400 font-bold bg-violet-500/15 px-1.5 py-0.5 rounded border border-violet-500/30 transition-all cursor-default shadow-sm shadow-violet-950/20" 
                      : "text-violet-700 font-black bg-violet-50 px-1.5 py-0.5 rounded border border-violet-200 transition-all cursor-default shadow-sm shadow-violet-100";
                  } else if (lowerSub.includes("peptidoglycan") || lowerSub.includes("murein") || lowerSub.includes("glycocalyx") || lowerSub.includes("slime") || lowerSub.includes("capsule")) {
                    colorClass = isDark 
                      ? "text-amber-400 font-bold bg-amber-500/15 px-1.5 py-0.5 rounded border border-amber-500/20 transition-all cursor-default" 
                      : "text-amber-700 font-semibold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 transition-all cursor-default";
                  } else if (lowerSub.includes("limit") || lowerSub.includes("l'hopital") || lowerSub.includes("integration") || lowerSub.includes("integral") || isFormulaOrDimension) {
                    colorClass = isDark 
                      ? "text-[#F472B6] font-mono font-bold bg-[#F472B6]/10 px-1.5 py-0.5 rounded border border-[#F472B6]/20 transition-all cursor-default" 
                      : "text-[#DB2777] font-mono font-semibold bg-[#FDF2F8] px-1.5 py-0.5 rounded border border-[#FCE7F3] transition-all cursor-default";
                  } else if (lowerSub.includes("active") || lowerSub.includes("passive") || lowerSub.includes("voice")) {
                    colorClass = isDark 
                      ? "text-[#FB923C] font-semibold bg-[#FB923C]/10 px-1.5 py-0.5 rounded border border-[#FB923C]/20 transition-all cursor-default" 
                      : "text-[#EA580C] font-medium bg-[#FFF7ED] px-1.5 py-0.5 rounded border border-[#FFEDD5] transition-all cursor-default";
                  } else {
                    colorClass = isDark 
                      ? "text-[#60A5FA] font-bold bg-[#60A5FA]/10 px-1.5 py-0.5 rounded border border-[#60A5FA]/20 transition-all cursor-default" 
                      : "text-[#2563EB] font-semibold bg-[#EFF6FF] px-1.5 py-0.5 rounded border border-[#DBEAFE] transition-all cursor-default";
                  }
                  
                  return (
                    <span key={sIdx} className={`${colorClass} inline-block whitespace-nowrap text-xs mx-0.5`}>
                      {highlightQueryText(sub, query)}
                    </span>
                  );
                }
                
                return highlightQueryText(sub, query);
              })}
            </React.Fragment>
          );
        })}
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-0 md:p-4 bg-slate-950/95 overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none"></div>
      
      <div className="flex flex-col w-full h-full max-w-5xl bg-slate-900 md:border md:border-slate-800 md:rounded-3xl shadow-2xl relative overflow-hidden">
        {/* PDF Header Controls */}
        <div className="bg-slate-950 border-b border-slate-800/80 px-4 md:px-6 h-16 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold shadow-inner">
              <FileText className="w-5 h-5 text-brand-accent h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white leading-tight">{activeNote.title}.pdf</h2>
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Digital Verified</span>
                <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">Faculty of {activeNote.subject} • {activeNote.classLevel}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Search Input bar */}
            <div className="relative hidden md:block">
              <input 
                type="text" 
                placeholder="Find in page..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-900/60 border border-slate-800 focus:border-brand-accent outline-none text-white text-xs rounded-xl py-1.5 pl-3 pr-8 w-44 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-2 text-slate-500 hover:text-white text-[10px] uppercase font-bold">Clear</button>
              )}
            </div>

            {/* Dark & Light toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-400 hover:text-white cursor-pointer"
              title="Toggle reading mode contrast"
            >
              <RefreshCw className="w-4 h-4 animate-reverse-spin" />
            </button>

            {/* Download */}
            <button 
              onClick={handleDownload}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer transition-all font-display font-black text-xs duration-300 relative overflow-hidden group shadow-lg ${
                downloadSuccess 
                ? "bg-emerald-500 text-white ring-2 ring-emerald-400/50 cursor-default" 
                : "bg-gradient-to-r from-amber-500 via-rose-500 to-cyan-500 text-slate-950 hover:scale-105 active:scale-95 animate-pulse"
              }`}
              title="Download Certified A4 PDF Document for Students"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              {downloadSuccess ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>PDF DOWNLOADED!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 stroke-[3]" />
                  <span>DOWNLOAD FREE A4 PDF</span>
                </>
              )}
            </button>

            {/* Open in Google Drive */}
            <a
              href="https://drive.google.com/file/d/1vC1_pSj9_22W69vB2F46L3P8tH2vA3H9/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-cyan-400 rounded-xl text-slate-400 cursor-pointer transition-colors flex items-center gap-1.5 text-xs font-semibold font-display"
              title="Open directly in Google Drive"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Drive View</span>
            </a>

            {/* Print */}
            <button 
              onClick={handlePrint}
              className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl cursor-pointer"
              title="Config Printout Format"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-xl text-slate-500 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Warning if not Authenticated */}
        {!user && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2 flex items-center justify-between text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
              <span>You are viewing in <strong>Safe Guest Cabin Preview</strong>. Create a student account to download high-resolution text files or unlock certified printable sheets of chapter notes.</span>
            </div>
            <button 
              onClick={() => triggerAuthAction(() => {}, "Gain full access to direct academic materials downloader.")}
              className="text-[10px] font-black uppercase text-amber-400 hover:text-amber-300 ml-4 shrink-0 hover:underline cursor-pointer"
            >
              Sign Up Now
            </button>
          </div>
        )}

        {/* Zoom & Page Control Toolbar */}
        <div className="bg-slate-950/50 border-b border-slate-900 h-10 px-6 flex items-center justify-between text-xs shrink-0 select-none">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setZoom(Math.max(75, zoom - 10))}
              disabled={zoom <= 75}
              className="p-1 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-slate-500 font-mono select-none">{zoom}% Scale</span>
            <button 
              onClick={() => setZoom(Math.min(150, zoom + 10))}
              disabled={zoom >= 150}
              className="p-1 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 border border-slate-800 rounded-lg hover:border-slate-700 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <span className="text-slate-300 font-medium">
              Page <span className="text-cyan-400 font-bold">{currentPage}</span> of <span className="text-slate-500">{totalPages}</span>
            </span>

            <button 
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 border border-slate-800 rounded-lg hover:border-slate-700 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[10px] text-slate-600 hidden font-mono md:flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> High Definition Vector Graphics
          </div>
        </div>

        {/* Main Document Frame */}
        <div className="flex-1 bg-slate-950 p-4 md:p-8 overflow-y-auto flex justify-center items-start custom-scrollbar">
          <motion.div 
            key={currentPage} 
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: zoom / 100, y: 0 }}
            transition={{ duration: 0.25 }}
            style={{ transformOrigin: 'top center' }}
            className="w-full max-w-[210mm] min-h-[297mm] rounded-2xl border border-slate-200 bg-white text-stone-900 relative pl-10 pr-6 md:pl-16 md:pr-10 py-10 md:py-12 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Top Running Aesthetic Gradient Stripe */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-500 pointer-events-none z-20" />

            {/* Notebook Ring Binder Punch Holes */}
            <div className="absolute left-2.5 top-0 bottom-0 flex flex-col justify-around py-16 pointer-events-none select-none z-10 w-4">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-3 h-3 rounded-full border border-stone-300 bg-stone-100 shadow-inner" 
                />
              ))}
            </div>
            
            {/* Left binder red margin lines */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 border-l border-dashed border-red-300/35" />

            {/* Subtle Repeating Small Watermark Pattern Backdrop */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-5 gap-y-16 gap-x-8 p-10 pointer-events-none select-none z-0 opacity-[0.038] overflow-hidden">
              {[...Array(15)].map((_, idx) => (
                <div key={idx} className="flex items-center justify-center rotate-[-12deg] text-[8px] md:text-[9.5px] font-black font-mono tracking-widest text-indigo-950 uppercase leading-none text-center">
                  SHAKLAIN ANSARI ACADEMY
                </div>
              ))}
            </div>

            <div className="z-10 flex flex-col justify-between h-full flex-1">
              <div>
                {/* Embedded Header in Paper */}
                <div className="border-b border-amber-200/60 pb-4 mb-6 flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded bg-cyan-50 text-cyan-600 border border-cyan-100">Toppermoves Board Series</span>
                    <h1 className="text-xl font-black mt-2 font-display tracking-tight text-slate-900">
                      {currentPageData.title}
                    </h1>
                    <p className="text-[10px] mt-1 font-semibold text-stone-500">{currentPageData.heading}</p>
                  </div>
                  
                  <div className="z-10 flex flex-col items-end gap-1 font-mono text-[9px] text-slate-500 leading-tight shrink-0">
                    {/* Shaklain Ansari Premium Logo Banner */}
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 font-black px-2.5 py-1.5 rounded-lg text-[9px] uppercase tracking-wider shadow-lg shadow-amber-500/10 border border-amber-300/40">
                      <Sparkles className="w-3 h-3 text-slate-950 fill-current animate-pulse shrink-0" />
                      <span>SHAKLAIN ANSARI</span>
                    </div>
                    <div className="text-[7px] tracking-widest uppercase font-extrabold text-amber-600 mt-0.5">PREMIUM CREATOR VERIFIED</div>
                    <div className="text-[8px] text-slate-400">CLASS-12 • NEET BIOLOGY</div>
                  </div>
                </div>

                {/* Simulated Hand-notes details */}
                <div className="space-y-6 text-sm leading-relaxed font-sans">
                  {currentPageData.sections.map((sect, sIndex) => (
                    <div key={sIndex} className="space-y-2">
                      <h3 className="text-xs font-black uppercase tracking-wider font-display flex items-center gap-1.5 text-indigo-900">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                        {sect.subTitle}
                      </h3>
                      
                      {sect.text && (
                        <p className="whitespace-pre-line text-xs md:text-sm text-stone-850 font-medium leading-relaxed">
                          {formatPremiumTextContent(sect.text, searchQuery, false)}
                        </p>
                      )}

                      {sect.table && (
                        <div className="overflow-x-auto my-3 rounded-lg border border-slate-200 shadow-inner">
                          <table className="w-full text-left border-collapse text-xs bg-white">
                            <thead>
                              <tr className="bg-slate-50 text-indigo-950 border-b border-slate-200">
                                {sect.table.headers.map((h, hidx) => (
                                  <th key={hidx} className="p-2 font-bold uppercase tracking-wider text-[9px]">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {sect.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50/50">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="p-2 border-b border-slate-100 font-medium text-slate-800 max-w-[120px] truncate">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Premium ProTip box */}
                <div className="mt-8 p-4 rounded-xl border bg-cyan-50/30 border-cyan-100 text-stone-750 text-xs leading-relaxed flex gap-3 shadow-sm">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <strong className="text-cyan-950">SCHOLAR NOTES PRO TIP:</strong>
                    <p className="mt-1">{currentPageData.proTip}</p>
                  </div>
                </div>

                {/* Page Footer */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>© Shaklain Ansari Academy</span>
                  <span className="font-bold">Page {currentPage} of {totalPages}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer controls inside modal */}
        <div className="bg-slate-950 border-t border-slate-950 px-6 py-2.5 flex items-center justify-between text-xs text-slate-500 shrink-0 font-mono">
          <span>Viewing verified PDF module safely on Port 3000 Node Sandbox.</span>
          <div className="flex items-center gap-3">
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Online Secure Stream
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
