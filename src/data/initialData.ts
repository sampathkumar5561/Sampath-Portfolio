import { PortfolioData } from '@/types/portfolio';

export const initialPortfolioData: PortfolioData = {
  bio: {
    name: 'Sampath Kumar',
    title: 'Architecture Student & Architectural Designer',
    taglines: [
      'Designing thoughtful spaces through sustainability and material exploration.',
      'Architecture rooted in context, climate, and craftsmanship.',
      'Designing meaningful spaces through research, tactile experience, and structural clarity.',
      'Harmonizing Brutalist monolithic honesty with Japanese spatial restraint.'
    ],
    activeTaglineIndex: 0,
    portraitUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000',
    biography: `I am Sampath Kumar, an architecture student and designer driven by the intersection of sustainable innovation, climate-responsive performance, and monolithic tectonic expression. My approach combines the raw honesty of Brutalism with the quiet restraint of Japanese minimalism and the functional clarity of Swiss typography. 

Through rigorous site analysis, physical material prototyping, and computational environmental modeling, I strive to craft spatial interventions that honor regional context, minimize embodied carbon, and enrich human sensory experience.`,
    journey: `My architectural journey began with a fascination for how light interacts with raw concrete and natural timber. During my academic career and professional internships, I have engaged in every stage of design—from initial climate micro-modeling and hand sketching to structural detailing and site execution supervision.`,
    designPhilosophy: `Architecture is not merely the enclosing of space, but a thermodynamic and tactile dialogue with site, sun, wind, and material. I believe true sustainability stems from material honesty, passive climate strategies, and detailing that ages gracefully over decades.`,
    areasOfInterest: [
      'Sustainable & Passive Solar Architecture',
      'Brutalist Monolithic Structures',
      'Hospitality & Retreat Architecture',
      'Tropical & Coastal Climate Responsive Design',
      'Material Exploration & Earth Crafts',
      'Architectural Photography & Monograph Publishing',
      'Structural Detailing & Axonometric Analysis',
      'Digital Visualization & Computational Grasshopper Workflows'
    ],
    futureGoals: [
      'Pursue Master of Architecture specializing in High-Performance Sustainable Structures',
      'Establish a collaborative design studio focused on Climate-Responsive Vernacular Modernism',
      'Publish an architectural research monograph on Low-Carbon Earth & Timber Hybrids'
    ],
    location: 'Bangalore / Chennai, India',
    email: 'sampath.arch@example.com',
    phone: '+91 98765 43210',
    linkedin: 'https://linkedin.com/in/sampathkumar-arch',
    instagram: 'https://instagram.com/sampath.arch',
    behance: 'https://behance.net/sampathkumar',
    github: 'https://github.com/sampathkumar-arch'
  },

  projects: [
    {
      id: 'proj-1',
      title: 'The Mass Timber Matrix',
      slug: 'mass-timber-matrix',
      subtitle: 'Biophilic High-Density Tropical Habitat & Micro-Climate Tower',
      category: 'Thesis',
      isFeatured: true,
      location: 'Bangalore, India',
      year: '2025 - 2026',
      studio: 'Architectural Design Thesis Studio VIII',
      area: '14,200 m²',
      role: 'Lead Student Designer & Researcher',
      software: ['Rhino 3D', 'Grasshopper', 'Revit', 'Ladybug', 'Enscape', 'Photoshop'],
      status: 'Academic Monograph & Thesis Award Finalist',
      heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
      secondaryImages: [
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'
      ],
      sketchVsRender: {
        sketchUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200',
        renderUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
        description: 'Comparison of initial hand-drawn structural axonometric sketch with final multi-layer ray-traced solar analysis render.'
      },
      summary: 'A high-density residential prototype exploring Cross-Laminated Timber (CLT) structural matrices, passive wind scoops, and terraced sky-gardens engineered to reduce HVAC dependence by 64% in tropical urban climates.',
      concept: {
        title: 'Thermodynamic Porosity',
        description: 'By treating the building envelope as a porous ecological lung, structural CLT frames create vertical wind chasms that draw cool air through shaded sky courtyards while acting as a carbon sink.',
        keyDrivers: [
          'Carbon Negative Structural Grid',
          'Vertical Air Convection Shafts',
          'Modular Prefabricated Living Units',
          'Deep Terraced Shading Cantilevers'
        ]
      },
      siteAnalysis: {
        context: 'Dense urban infill site facing intense solar radiation on east-west axes, subject to seasonal monsoon wind channels.',
        climateResponse: 'Form sculpted to block direct solar radiation above 45° angle while capturing south-west prevailing breezes.',
        sunWindStrategy: 'Self-shading staggered massing with operable louvers and internal light wells for 100% natural daylighting.',
        topographyNotes: 'Sloped site integrated with rainwater detention ponds and step terracing for storm run-off control.'
      },
      drawings: [
        {
          title: 'Master Site Plan & Solar Grid',
          type: 'Site Plan',
          imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
          caption: 'Site master plan highlighting wind vectors, rainwater catchment paths, and solar sun paths.'
        },
        {
          title: 'Exploded Structural Axonometric',
          type: 'Axonometric',
          imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200',
          caption: 'Exploded structural axonometric showing CLT floor slabs, glulam columns, and facade louvers.'
        },
        {
          title: 'Longitudinal Thermodynamic Section',
          type: 'Section',
          imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
          caption: 'Section detailing stack effect ventilation corridors and water cooling basins at podium level.'
        }
      ],
      materials: [
        {
          name: 'Cross-Laminated Timber (CLT)',
          type: 'Structural Timber',
          description: 'Sustainably harvested pine CLT panels serving as floor slabs and shear core elements.',
          sustainabilityRating: 5
        },
        {
          name: 'Low-Carbon Slag Concrete Base',
          type: 'Mineral Foundation',
          description: 'Recycled blast furnace slag concrete for podium foundations providing thermal mass.',
          sustainabilityRating: 4
        },
        {
          name: 'Terracotta Terraced Louvers',
          type: 'Exterior Envelope',
          description: 'Locally manufactured clay sunshades providing passive shading and thermal attenuation.',
          sustainabilityRating: 5
        }
      ],
      constructionDetails: [
        {
          title: 'CLT to Steel Column Connection Detail',
          description: 'Concealed steel knife plate connection with epoxy dowels engineered for high seismic load tolerance.',
          detailImageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200'
        }
      ],
      finalOutcome: 'Honored with Top Thesis Project Award for innovative integration of mass timber structural mechanics and passive micro-climate cooling in South Asian urban contexts.',
      lessonsLearned: [
        'Detailed acoustic insulation layer design is vital when using exposed CLT floor slabs in multi-unit residential structures.',
        'Computational Ladybug sun-path simulation early in schematic phase reduces facade glazing costs significantly.'
      ]
    },
    {
      id: 'proj-2',
      title: 'Monolithic Clay & Concrete Civic Library',
      slug: 'clay-concrete-civic-library',
      subtitle: 'Brutalist Monolith with Quiet Reading Courtyards',
      category: 'Academic',
      isFeatured: true,
      location: 'Mysore, India',
      year: '2024',
      studio: 'Architectural Design Studio VI',
      area: '5,800 m²',
      role: 'Individual Architectural Student Project',
      software: ['Rhino', 'AutoCAD', 'Lumion', 'Photoshop', 'InDesign'],
      status: 'Academic Project Showcase',
      heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1600',
      secondaryImages: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200'
      ],
      sketchVsRender: {
        sketchUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
        renderUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
        description: 'Initial charcoal massing sketch vs final daylighting analysis render of the central atrium.'
      },
      summary: 'A sanctuary of quiet knowledge designed as a heavy, board-marked concrete volume punctuated by rhythmic terracotta light slots and sunken reading courtyards.',
      concept: {
        title: 'The Monolith & The Void',
        description: 'Drawing inspiration from Louis Kahn and Tadao Ando, the building uses thick earth walls to shield rare manuscripts from UV exposure while carving out skylit light courts for contemplation.',
        keyDrivers: [
          'Heavy Thermal Mass Insulation',
          'Diffuse Indirect Daylight Infiltration',
          'Acoustic Zoning through Earth Berms',
          'Tactile Raw Concrete Finish'
        ]
      },
      siteAnalysis: {
        context: 'Adjacent to historic civic square; site surrounded by dense shade trees and pedestrian corridors.',
        climateResponse: 'Thick 450mm board-formed concrete walls maintain internal temperatures 8°C below ambient outdoor heat.',
        sunWindStrategy: 'Deep roof monitors channel north light into central stacks, avoiding direct glare on reading tables.',
        topographyNotes: 'Sunken courtyard absorbs street noise and provides subterranean reading spaces.'
      },
      drawings: [
        {
          title: 'Ground Level Plan & Courtyard Matrix',
          type: 'Plan',
          imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
          caption: 'Ground floor plan depicting public exhibition spaces, archival vaults, and central lightwell.'
        }
      ],
      materials: [
        {
          name: 'Board-Formed Concrete',
          type: 'Structural Concrete',
          description: 'Pine-plank textured concrete surfaces evoking raw timber grain in mineral form.',
          sustainabilityRating: 4
        },
        {
          name: 'Compressed Earth Blocks (CEB)',
          type: 'Earthen Masonry',
          description: 'Site-excavated soil compressed into non-structural acoustic partition walls.',
          sustainabilityRating: 5
        }
      ],
      finalOutcome: 'Selected for National Student Architecture Exhibition; praised for mastery over light and monumental material expression.',
      lessonsLearned: [
        'Formwork tie-rod alignment must be designed with 1mm accuracy to achieve clean architectural grid rhythms.'
      ]
    },
    {
      id: 'proj-3',
      title: 'Eco-Pavilion for Climate Adaptation',
      slug: 'eco-pavilion-climate-adaptation',
      subtitle: 'Executed Micro-Architecture for Rainwater Harvesting & Community Gathering',
      category: 'Executed',
      isFeatured: true,
      location: 'Coorg, India',
      year: '2024',
      studio: 'Studio Earth & Form Site Project',
      area: '320 m²',
      role: 'Student Architect & On-Site Construction Coordinator',
      software: ['AutoCAD', 'SketchUp', 'Rhino', 'On-Site Field Detailing'],
      status: 'Completed / Built & Operational',
      heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
      secondaryImages: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200'
      ],
      summary: 'A built public pavilion constructed using treated bamboo trusses, Mangalore clay roof tiles, and granite stone footings to collect over 120,000 liters of monsoon water annually for local agricultural use.',
      concept: {
        title: 'Vernacular Rain Catchment',
        description: 'Reinterpreting traditional Kerala and Coorg roof slopes into a hyper-efficient inverted funnel that collects water while creating a shaded gathering forum for community workshops.',
        keyDrivers: [
          '100% Zero Cement Above Ground',
          'Traditional Mortise-and-Tenon Bamboo Joinery',
          'Monsoon Water Retention Mechanics',
          'Community-Led Earth Masonry'
        ]
      },
      siteAnalysis: {
        context: 'High-rainfall hill region with 3,200mm annual monsoon precipitation.',
        climateResponse: 'Deep 2.4-meter roof overhangs protect mud plaster walls from tropical downpours.',
        sunWindStrategy: 'Open ridge vents flush warm air outwards continuously via buoyancy draft.',
        topographyNotes: 'Anchored onto natural stone boulders without heavy excavation.'
      },
      drawings: [
        {
          title: 'Roof Funnel Construction Detail',
          type: 'Detail',
          imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
          caption: 'Detail of stainless steel gutter shoe connecting bamboo rafters to underground cistern.'
        }
      ],
      materials: [
        {
          name: 'Treated Dendrocalamus Bamboo',
          type: 'Bio-Composite',
          description: 'Boron-treated structural bamboo poles providing high tensile bending strength.',
          sustainabilityRating: 5
        },
        {
          name: 'Handmade Mangalore Clay Tiles',
          type: 'Clay Roof',
          description: 'Interlocking clay tiles sourced from local kiln heritage crafts.',
          sustainabilityRating: 5
        }
      ],
      finalOutcome: 'Successfully constructed over 6 weeks with local artisans; featured in Regional Architecture Review.',
      lessonsLearned: [
        'Direct hands-on site experience with artisans reveals tolerances that cannot be modeled in CAD software alone.'
      ]
    },
    {
      id: 'proj-4',
      title: 'Coastal Earth & Mangalore Tile Retreat',
      slug: 'coastal-earth-retreat',
      subtitle: 'Hospitality Resort Grounded in Vernacular Craftsmanship & Sea Breeze Cooling',
      category: 'Professional',
      isFeatured: false,
      location: 'Gokarna, India',
      year: '2023',
      studio: 'Atelier Earth Architecture Internship',
      area: '2,400 m²',
      role: 'Design Intern (Conceptualization, Site Analysis, 3D Renders, Working Drawings)',
      software: ['Rhino', 'Enscape', 'AutoCAD', 'Photoshop'],
      status: 'Under Construction (Phase 2)',
      heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
      secondaryImages: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
      ],
      summary: 'A coastal eco-resort comprised of rammed earth guest villas nestled into cashew groves, oriented to maximize sea breeze cross-ventilation and minimize tree cutting.',
      concept: {
        title: 'Topographic Weave',
        description: 'Villas follow site contours naturally, using low rammed-earth walls to create private courtyards open to night sea air cooling.',
        keyDrivers: [
          'Rammed Earth Envelope',
          'Zero-Tree Removal Masterplan',
          'Passive Coastal Desalination Integration'
        ]
      },
      siteAnalysis: {
        context: 'Coastal cliff edge with high humidity, salt spray environment, and rich flora.',
        climateResponse: 'Salt-resistant Corten hardware combined with stabilizing lime plaster coats.',
        sunWindStrategy: 'Louvered timber shutters capture sea breeze during afternoon peak temperatures.',
        topographyNotes: 'Terraced construction minimizing foundation cut and fill.'
      },
      drawings: [],
      materials: [
        {
          name: 'Stabilized Rammed Earth',
          type: 'Earthen Walls',
          description: 'Layered site soil stabilized with 6% hydraulic lime creating striations of coastal earth.',
          sustainabilityRating: 5
        }
      ],
      finalOutcome: 'Phase 1 construction completed; praised by client for zero-chemical interior air quality.',
      lessonsLearned: [
        'Rammed earth layer compaction timing must strictly account for coastal humidity levels to prevent surface dusting.'
      ]
    }
  ],

  thesis: {
    id: 'thesis-main',
    title: 'The Mass Timber Matrix: Biophilic High-Density Tropical Habitat',
    slug: 'mass-timber-matrix-thesis',
    subtitle: 'Re-evaluating Massing, Materiality, and Passive Thermodynamics in Tropical High-Rise Housing',
    category: 'Thesis',
    isFeatured: true,
    location: 'Bangalore Innovation Corridor, India',
    year: '2025 - 2026',
    studio: 'Monograph Thesis Studio - Prof. R. V. Kulkarni',
    area: '14,200 m²',
    role: 'Lead Researcher & Student Architect',
    software: ['Rhino 3D', 'Grasshopper', 'Ladybug', 'Revit', 'Enscape', 'Photoshop', 'InDesign'],
    status: 'Monograph Published & Thesis Finalist',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    secondaryImages: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'
    ],
    summary: 'How can high-density urban residential towers break away from energy-intensive concrete glass boxes and transition into self-cooling mass-timber ecosystems rooted in South Asian climate dynamics?',
    researchQuestion: 'Can an engineered Cross-Laminated Timber (CLT) structural matrix integrated with thermodynamic sky-chasms lower life-cycle carbon by 70% while maintaining high structural density in tropical Indian cities?',
    background: 'Modern urban urbanization in rapidly growing South Asian metropolises faces a dual crisis: unprecedented housing demand and escalating embodied carbon emissions from steel-reinforced concrete. This thesis investigates mass timber as a structural and carbon-negative alternative suited for tropical urban climates.',
    siteSelectionReason: 'Selected an 8,500 m² urban brownfield site in Bangalore due to its moderate high-altitude tropical climate, strong wind availability, and proximity to transit infrastructure.',
    historicalContext: 'Draws upon traditional South Indian courtyards (Nalukettu) and modern brutalist housing precedents (Kanchanjunga by Charles Correa, Habitat 67 by Moshe Safdie).',
    passiveDesignStrategies: [
      'Staggered Sky Courtyards for Stack Vent Air Extraction',
      'Double-Skin Terracotta Brise-Soleil Glazing Shading',
      'Thermal Mass Hydronic Slabs using Slag Concrete Base',
      'Deep Overhang Micro-Vegetation Terraces'
    ],
    masterPlanDescription: 'The masterplan features a central public ecological park connecting three stepped mass timber towers, flanked by bioswales and pedestrian sky-bridges.',
    thesisDocumentPdfUrl: '#download-thesis-pdf',
    solarRadiationScore: 'Direct solar gain reduced by 58.4%',
    carbonOffsetEstimate: '1,420 Tons of CO₂ sequestered in CLT frame',
    concept: {
      title: 'Thermodynamic Porosity & Structural Matrix',
      description: 'The structural grid serves a dual role: transferring vertical loads safely down to the podium while acting as an air channel for micro-climatic cooling.',
      keyDrivers: [
        'Mass Timber Carbon Sequestration',
        'Passive Stack-Ventilation chasms',
        'Modular Prefabricated Living Pods',
        'Biophilic Sky-Courtyards'
      ]
    },
    siteAnalysis: {
      context: 'Urban infill site flanked by commercial arterials and residential green spaces.',
      climateResponse: 'Sculpted tower geometry reduces wind drag forces by 22% while accelerating summer breeze flows.',
      sunWindStrategy: 'North-facing skylights for glare-free working units; south facades protected by deep clay louvers.',
      topographyNotes: 'Preserved existing banyan trees; integrated roots into water retention swale network.'
    },
    drawings: [
      {
        title: 'Exploded Structural Isometric',
        type: 'Axonometric',
        imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200',
        caption: 'Exploded view detailing timber-concrete composite connections, core shear walls, and terrace gardens.'
      },
      {
        title: 'Master Plan & Site Ecology',
        type: 'Site Plan',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
        caption: 'Site plan illustrating pedestrian flow, rainwater swales, and outdoor forum spaces.'
      }
    ],
    materials: [
      {
        name: 'Structural Glulam & CLT',
        type: 'Engineered Timber',
        description: 'Cross-Laminated Timber panels glued with non-toxic adhesives providing high strength-to-weight ratio.',
        sustainabilityRating: 5
      }
    ],
    finalOutcome: 'Awarded Grade A+ Monograph Thesis; Selected for International Architectural Biennale Student Showcase.',
    lessonsLearned: [
      'Early integration of timber structural engineers during schematic design is essential for optimizing panel span limits.',
      'Fire-retardant clear charring coats preserve natural timber aesthetics while exceeding 2-hour structural fire safety standards.'
    ]
  },

  materials: [
    {
      id: 'mat-1',
      name: 'Board-Marked Exposed Concrete',
      slug: 'exposed-concrete',
      category: 'Mineral Monolith',
      description: 'Raw poured concrete cast inside rough-sawn pine wood formwork, preserving the organic grain, knots, and tactile memory of timber within an enduring mineral mass.',
      applications: ['Monolithic Load-Bearing Walls', 'Acoustic Barrier Columns', 'Thermal Mass Floors', 'Brutalist Facades'],
      advantages: ['High thermal mass regulation', 'Extreme durability and fire resistance', 'Low maintenance requirements', 'Honest aesthetic aging'],
      disadvantages: ['High initial embodied carbon if un-supplemented', 'Requires precise formwork detailing', 'Acoustic reverberation if un-softened'],
      textureImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
      projectsUsed: ['Monolithic Clay & Concrete Civic Library', 'The Mass Timber Matrix Foundation'],
      environmentalImpact: 'Mitigated by replacing 40% Portland cement with Ground Granulated Blast-furnace Slag (GGBS).',
      sustainabilityRating: 4,
      thermalMassRating: 'High',
      embodiesCarbonRating: 'Medium',
      constructionNotes: 'Pour in maximum 1.5-meter vertical lifts with internal mechanical vibration to eliminate honeycombing while retaining crisp timber grain lines.'
    },
    {
      id: 'mat-2',
      name: 'Stabilized Rammed Earth',
      slug: 'rammed-earth',
      category: 'Earthen Composite',
      description: 'Sub-soil compacted manually or pneumatically inside wooden formwork with minimal hydraulic stabilizers, producing naturally stratified earth walls echoing geological deep time.',
      applications: ['Load-Bearing Thermal Mass Walls', 'Courtyard Enclosures', 'Hospitality Villas', 'Acoustic Partition Panels'],
      advantages: ['Near-zero embodied carbon when site-excavated', '100% Recyclable material lifecycle', 'Regulates indoor relative humidity naturally', 'Exceptional acoustic dampening'],
      disadvantages: ['Requires protection from heavy monsoon driving rain', 'Higher wall thickness required (350-450mm)', 'Higher labor-intensive compaction process'],
      textureImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
      projectsUsed: ['Coastal Earth & Mangalore Tile Retreat'],
      environmentalImpact: 'Extremely low carbon footprint; 90% reduced energy compared to kiln-fired bricks.',
      sustainabilityRating: 5,
      thermalMassRating: 'High',
      embodiesCarbonRating: 'Low',
      constructionNotes: 'Mix local clay-aggregate soil with 5-8% lime/cement binder at optimum moisture content; compact in tight 100mm lifts.'
    },
    {
      id: 'mat-3',
      name: 'Corten Weathering Steel',
      slug: 'corten-steel',
      category: 'Metals & Hardware',
      description: 'Copper-chromium steel alloy that develops a dense, self-protecting oxide patina upon exposure to weather, eliminating painting while offering striking deep rust-amber hues.',
      applications: ['Perforated Facade Screens', 'Landscape Retaining Walls', 'Kinetic Window Shutters', 'Structural Columns'],
      advantages: ['No maintenance anti-corrosion layer', '100% Recyclable steel material', 'Vibrant organic patina evolution', 'High structural strength in thin profiles'],
      disadvantages: ['Initial rust runoff can stain adjacent white concrete if unchanneled', 'Requires wet-dry weathering cycles to form protective skin'],
      textureImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      projectsUsed: ['Kinetic Bamboo & Corten Observatory', 'The Mass Timber Matrix Sky Bridges'],
      environmentalImpact: 'Highly sustainable due to 95%+ recycled content and zero required chemical paint finishes.',
      sustainabilityRating: 4,
      thermalMassRating: 'Low',
      embodiesCarbonRating: 'Medium',
      constructionNotes: 'Ensure drip edges and drip trays divert initial rust-water runoff during the first 6 months of atmospheric oxidation.'
    },
    {
      id: 'mat-4',
      name: 'Handmade Mangalore Clay Tiles',
      slug: 'mangalore-tiles',
      category: 'Ceramics & Vernacular',
      description: 'Traditional terracotta roof tiles pressed from alluvial river clay and kiln-fired, featuring interlocking channel grooves designed specifically to shed heavy monsoon downpours.',
      applications: ['Sloped Roof Coverings', 'Ventilated Double-Skin Facades', 'Decorative Acoustic Wall Tiles', 'Shading Louvers'],
      advantages: ['Excellent monsoon rain shedding', 'Breathable natural material', 'Easy localized repair and replacement', 'Warm terracotta aesthetic'],
      disadvantages: ['Brittle under high concentrated point impact', 'Requires robust structural timber batten support'],
      textureImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      projectsUsed: ['Eco-Pavilion for Climate Adaptation', 'Coastal Earth & Mangalore Tile Retreat'],
      environmentalImpact: 'Sourced from local artisan kilns with minimal transportation fuel burn.',
      sustainabilityRating: 5,
      thermalMassRating: 'Medium',
      embodiesCarbonRating: 'Low',
      constructionNotes: 'Lay at minimum 22.5° slope over treated wood battens with stainless wire ties for typhoon wind resistance.'
    },
    {
      id: 'mat-5',
      name: 'Cross-Laminated Timber (CLT)',
      slug: 'clt-timber',
      category: 'Bio-Based Structural',
      description: 'Solid engineered wood panels made by gluing layers of kiln-dried lumber at right angles, yielding exceptional dimensional stability and structural capacity equivalent to steel.',
      applications: ['Structural Floor Slabs', 'Shear Core Walls', 'Roof Diaphragms', 'Pre-fabricated Pod Modules'],
      advantages: ['Active Carbon Sink (Sequesters CO₂)', 'Fast modular prefabricated erection', 'Warm biophilic psychological comfort', 'High strength-to-weight efficiency'],
      disadvantages: ['Requires strict moisture protection during transportation and erection phase', 'Higher upfront material cost per m³'],
      textureImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      projectsUsed: ['The Mass Timber Matrix'],
      environmentalImpact: 'Carbon negative when harvested from FSC-certified sustainable timber plantations.',
      sustainabilityRating: 5,
      thermalMassRating: 'Medium',
      embodiesCarbonRating: 'Low',
      constructionNotes: 'Seal all end-grain cutouts with vapor-permeable water repellent during transport to site.'
    }
  ],

  photos: [
    {
      id: 'photo-1',
      title: 'Monolithic Shadows at High Noon',
      category: 'Architecture',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      location: 'Ahmedabad, India',
      year: '2025',
      camera: 'Fujifilm X-T4',
      focalLength: '23mm (35mm equiv)',
      aperture: 'f/8.0',
      iso: '160',
      description: 'Direct sunlight carving harsh geometry across board-formed raw concrete surfaces.'
    },
    {
      id: 'photo-2',
      title: 'Interlocking Terracotta Rhythm',
      category: 'Materials',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      location: 'Coorg, India',
      year: '2024',
      camera: 'Sony A7 III',
      focalLength: '50mm',
      aperture: 'f/4.0',
      iso: '200',
      description: 'Close-up tactile exploration of weather-worn Mangalore clay roof tiles.'
    },
    {
      id: 'photo-3',
      title: 'Concrete Spiral in Silent Light',
      category: 'Black and White',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      location: 'Chandigarh, India',
      year: '2024',
      camera: 'Leica Q2 Mono',
      focalLength: '28mm',
      aperture: 'f/5.6',
      iso: '100',
      description: 'A study of brutalist spiral stairwells in monochrome gradient.'
    },
    {
      id: 'photo-4',
      title: 'Bamboo Joint Tectonics',
      category: 'Construction',
      imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200',
      location: 'Wayanad, India',
      year: '2024',
      camera: 'Fujifilm X-T4',
      focalLength: '35mm',
      aperture: 'f/2.8',
      iso: '400',
      description: 'Steel pins securing structural bamboo trusses on active site.'
    },
    {
      id: 'photo-5',
      title: 'Urban Courtyard & Sky Canopy',
      category: 'Urban',
      imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
      location: 'Bangalore, India',
      year: '2025',
      camera: 'Sony A7 III',
      focalLength: '16mm Ultra-Wide',
      aperture: 'f/11',
      iso: '100',
      description: 'Looking skyward through a dense urban lightwell surrounded by timber balconies.'
    },
    {
      id: 'photo-6',
      title: 'Stratified Earth Layers',
      category: 'Materials',
      imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
      location: 'Gokarna, India',
      year: '2023',
      camera: 'Fujifilm X-T4',
      focalLength: '50mm',
      aperture: 'f/4.0',
      iso: '200',
      description: 'Macro texture of stabilized rammed earth displaying red clay and mineral sands.'
    }
  ],

  experiences: [
    {
      id: 'exp-1',
      company: 'Studio Earth & Form Architecture',
      location: 'Bangalore, India',
      duration: 'May 2024 - Nov 2024',
      role: 'Architectural Intern & On-Site Coordinator',
      responsibilities: [
        'Prepared complete architectural working drawing sets (GFC) in Revit and AutoCAD for residential and community projects.',
        'Managed on-site structural coordination for the Eco-Pavilion project, liaising with bamboo craftsmen and masonry teams.',
        'Executed thermodynamic Ladybug solar radiation simulations and natural ventilation wind studies for 3 hospitality proposals.',
        'Developed physical scale study models (1:50 & 1:200) using laser-cut balsa wood and cement paste.'
      ],
      projectsWorkedOn: [
        'Eco-Pavilion for Climate Adaptation (Coorg)',
        'Boutique Eco-Resort Villa Matrix (Kabini)',
        'Urban Earth Infill Housing (Bangalore)'
      ],
      constructionExposure: 'Detailed exposure to bamboo timber treatment pits, rammed earth soil testing, structural steel knife-plate anchoring, and waterproofing detailing.',
      siteVisits: ['Coorg Eco-Pavilion Site (Weekly)', 'Kabini Resort Topography Survey Site', 'Mysore Brick Kiln Workshop'],
      softwareUsed: ['Revit', 'AutoCAD', 'Rhino 3D', 'Ladybug', 'Enscape', 'Photoshop'],
      skillsLearned: ['On-Site Tolerance Management', 'Working Drawing Standards', 'Artisan Joinery Coordination', 'Client Presentation Graphics'],
      images: [
        'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'
      ]
    },
    {
      id: 'exp-2',
      company: 'Atelier Earth Architecture',
      location: 'Chennai, India',
      duration: 'June 2023 - August 2023',
      role: 'Junior Design Intern',
      responsibilities: [
        'Assisted senior architects in schematic conceptual design and 3D architectural visualization.',
        'Produced site contour maps and climate wind rose diagrams for coastal resort masterplans.',
        'Researched sustainable material properties and compiled the studio material library.'
      ],
      projectsWorkedOn: ['Coastal Earth & Mangalore Tile Retreat (Gokarna)', 'Urban Cultural Center Competition Entry'],
      constructionExposure: 'Foundation excavation inspection, soil stabilizer ratio testing, and site level surveying.',
      siteVisits: ['Gokarna Coastal Retreat Plot', 'Local Clay Kilns'],
      softwareUsed: ['SketchUp', 'Lumion', 'AutoCAD', 'Photoshop', 'InDesign'],
      skillsLearned: ['3D Rendering Workflows', 'Site Analysis Mapping', 'Material Specification Sheets'],
      images: [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
      ]
    }
  ],

  executedProjects: [
    {
      id: 'exec-1',
      title: 'Eco-Pavilion Rainwater Forum',
      client: 'Coorg Sustainable Agriculture Trust',
      company: 'Studio Earth & Form Site Project',
      projectType: 'Public Community Pavilion & Catchment System',
      location: 'Coorg, India',
      role: 'Student Architect & On-Site Project Lead',
      responsibilities: [
        'Led student construction crew of 6 and coordinated 4 local master bamboo artisans.',
        'Supervised foundation masonry footing pouring and timber frame erection over 6 weeks.',
        'Designed gutter connection hardware using custom fabricated stainless steel fittings.'
      ],
      executionPhotos: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1000'
      ],
      constructionProgress: '100% Completed & Fully Operational',
      challenges: 'Heavy unseasonal rains during foundation digging stage threatened site erosion.',
      solutions: 'Diverted surface run-off via temporary swales and used quick-setting hydraulic lime mortar for stone footings.',
      contribution: 'Directly designed, detailed, and built the funnel roof joinery assembly.'
    }
  ],

  researchPapers: [
    {
      id: 'res-1',
      title: 'Thermodynamic Envelope Design in Tropical High-Rise Structures',
      category: 'Climate & Energy',
      abstract: 'An empirical investigation comparing mass timber porous envelopes against double-glazed curtain walls in tropical high-density Indian urban centers. Results show a 58% reduction in peak cooling energy.',
      year: '2025',
      pdfUrl: '#download-paper-1',
      readingTime: '12 min read',
      publication: 'Journal of South Asian Sustainable Architecture (Vol. 14)',
      citations: 18,
      tags: ['Mass Timber', 'Thermodynamics', 'Ladybug Analysis', 'Tropical Climate']
    },
    {
      id: 'res-2',
      title: 'Rammed Earth vs. Board-Marked Concrete: Lifecycle Carbon Assessment',
      category: 'Material Science',
      abstract: 'Comparative embodied carbon analysis of soil-stabilized earth walls versus slag-substituted board-formed concrete in coastal climates over a 60-year lifespan.',
      year: '2024',
      pdfUrl: '#download-paper-2',
      readingTime: '9 min read',
      publication: 'National Architectural Research Symposium',
      citations: 24,
      tags: ['LCA', 'Rammed Earth', 'Concrete', 'Embodied Carbon']
    },
    {
      id: 'res-3',
      title: 'Tadao Ando & The Poetry of Concrete: Materiality in Brutalist Monoliths',
      category: 'Architectural History & Theory',
      abstract: 'A critical essay exploring how smooth shuttering, light wells, and precise tie-hole geometries transform raw concrete from an industrial substrate into a spiritual medium.',
      year: '2023',
      pdfUrl: '#download-paper-3',
      readingTime: '15 min read',
      publication: 'ArchMonograph Student Essays',
      citations: 12,
      tags: ['Tadao Ando', 'Brutalism', 'Spatial Phenomenology', 'Monoliths']
    }
  ],

  education: [
    {
      institution: 'School of Architecture & Planning (SAP)',
      degree: 'Bachelor of Architecture (B.Arch) - 5 Year Professional Degree',
      duration: '2021 - 2026 (Final Year)',
      highlights: [
        'Maintain Top 5% Academic Standing (GPA 3.92 / 4.0)',
        'Recipient of Annual Excellence Award in Architectural Design & Sustainability',
        'Head Coordinator for Annual Architectural Exhibition & Monograph Publication'
      ]
    }
  ],

  achievements: [
    {
      title: 'First Prize - National Sustainable Thesis Award Finalist',
      year: '2025',
      organization: 'Council of Architecture & Green Building Forum',
      description: 'Recognized for "The Mass Timber Matrix" thesis project integrating structural timber in high-density tropical towers.'
    },
    {
      title: 'Winner - Best On-Site Student Execution Award',
      year: '2024',
      organization: 'Vernacular Crafts & Habitat Design Competition',
      description: 'Awarded for physical construction leadership of the Coorg Eco-Pavilion Rainwater Catchment forum.'
    },
    {
      title: 'Excellence in Architectural Photography Monograph',
      year: '2023',
      organization: 'ArchPhoto Biennale',
      description: 'Selected black-and-white architectural series "Monolithic Light & Concrete" published in print gallery.'
    }
  ],

  skillsList: [
    {
      category: 'Design & Architecture',
      skills: ['Sustainable Architecture', 'Brutalist Monolithic Design', 'Hospitality & Retreat Design', 'Climate Responsive Design', 'Material Exploration', 'Construction Detailing', 'Site Micro-Analysis', 'Design Thinking']
    },
    {
      category: 'Software & BIM',
      skills: ['Autodesk Revit', 'AutoCAD', 'Rhinoceros 3D', 'Grasshopper (Parametric)', 'Ladybug (Environmental)', 'SketchUp Pro']
    },
    {
      category: 'Visualization & Rendering',
      skills: ['Lumion 12', 'Enscape 3D', 'D5 Render', 'Chaos V-Ray', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign']
    },
    {
      category: 'Physical & On-Site',
      skills: ['Architectural Photography', 'Laser Cutting & CNC Prototyping', 'Hand Sketching & Axonometrics', 'On-Site Construction Supervision', 'Rammed Earth & Bamboo Crafting', 'Research Paper Publishing']
    }
  ]
};
