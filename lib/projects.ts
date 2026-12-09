// AUTO-GENERATED from the design handoff (design/projects-data.js).
// Gallery image order matches the source exactly. Images were downloaded from
// ipjlondon.com/wp-content/uploads/... into /public/projects/<slug>/NN.jpg.
// Known content quirks are intentional and kept verbatim (see README):
//  - Farsound body is Lorem Ipsum placeholder; location "TBA".
//  - EU Networks "Project Location" is a date (01/11/2023).
//  - Local Government Association Completion/Location are "N/A".
//  - Britishland 199 & 155 share the same body copy.

export interface ProjectDetail {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  sub: string
  /** Local gallery image paths, in display order. */
  images: string[]
  /** Grid card cover image (matches the live site). Not part of the detail gallery order. */
  cover: string
  details: ProjectDetail[]
  body: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'phaidon',
    title: 'Phaidon International',
    sub: 'London HQ',
    images: ['/projects/phaidon/01.jpg', '/projects/phaidon/02.jpg', '/projects/phaidon/03.jpg', '/projects/phaidon/04.jpg', '/projects/phaidon/05.jpg', '/projects/phaidon/06.jpg', '/projects/phaidon/07.jpg', '/projects/phaidon/08.jpg', '/projects/phaidon/09.jpg', '/projects/phaidon/10.jpg', '/projects/phaidon/11.jpg'],
    cover: '/projects/phaidon/10.jpg',
    details: [
    { label: 'Project', value: 'Phaidon International' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'Defined Interiors' },
    { label: 'Project Size', value: '8k Sq. Ft' },
    { label: 'Completion', value: '01/03/2022' },
    { label: 'Project Location', value: '6a Austine Friars, London' },
    ],
    body: [
    'A recent project for Phaidon International at CityPoint is a good example. Delivered in partnership with ODCreate, we started with a detailed furniture survey, identifying what could be reused.',
    'Key items were refurbished, existing technology retained or supplemented to ensure full functionality and surplus furniture redistributed through charity partnerships. The result was zero furniture sent to landfill, alongside clear carbon and cost benefits.',
    'Circularity is not an add on.',
    'It is something we can shape from the outset, helping clients make better decisions across cost, design and sustainability.',
    'We will be sharing more on this soon, but if you are exploring how reuse could be built into your next project, we would be happy to have that conversation.',
    ],
  },
  {
    slug: 'the-crown-estate',
    title: 'The Crown Estate',
    sub: 'Landlord, Cat A+',
    images: ['/projects/the-crown-estate/01.jpg', '/projects/the-crown-estate/02.jpg', '/projects/the-crown-estate/03.jpg', '/projects/the-crown-estate/04.jpg', '/projects/the-crown-estate/05.jpg', '/projects/the-crown-estate/06.jpg', '/projects/the-crown-estate/07.jpg', '/projects/the-crown-estate/08.jpg', '/projects/the-crown-estate/09.jpg', '/projects/the-crown-estate/10.jpg', '/projects/the-crown-estate/11.jpg', '/projects/the-crown-estate/12.jpg', '/projects/the-crown-estate/13.jpg', '/projects/the-crown-estate/14.jpg'],
    cover: '/projects/the-crown-estate/01.jpg',
    details: [
    { label: 'Project', value: 'The Crown Estate' },
    { label: 'Scope', value: 'Landlord, Cat A+' },
    { label: 'Designer/Architect', value: 'Collins Construction & Basha-Franklin' },
    { label: 'Project Size', value: '17k Sq. Ft' },
    { label: 'Completion', value: '01/02/2026' },
    { label: 'Project Location', value: '1 Vine Street, London' },
    ],
    body: [
    'IPJ collaborated with Collins Construction Ltd and Basha-Franklin, we delivered the FF&E package for Workplaces by The Crown Estate’s latest workplace project in Mayfair, helping to transform 17,500 sq.ft into a flexible, future-ready environment.',
    'Our focus was to support the wider design intent, creating cohesive and considered spaces that balance adaptability, performance and longevity while responding to evolving occupier needs.',
    'The scheme brings together two refurbished office floors alongside an upgraded ground floor reception, reflecting the value of early collaboration between construction, design and furniture. By aligning our contribution with the wider project vision, we helped create spaces that balance practicality, cohesion and flexibility.',
    ],
  },
  {
    slug: 'britishland-199-bishopsgate',
    title: 'Britishland 199 Bishopsgate',
    sub: 'London HQ',
    images: ['/projects/britishland-199-bishopsgate/01.jpg', '/projects/britishland-199-bishopsgate/02.jpg', '/projects/britishland-199-bishopsgate/03.jpg', '/projects/britishland-199-bishopsgate/04.jpg', '/projects/britishland-199-bishopsgate/05.jpg', '/projects/britishland-199-bishopsgate/06.jpg', '/projects/britishland-199-bishopsgate/07.jpg', '/projects/britishland-199-bishopsgate/08.jpg', '/projects/britishland-199-bishopsgate/09.jpg', '/projects/britishland-199-bishopsgate/10.jpg', '/projects/britishland-199-bishopsgate/11.jpg'],
    cover: '/projects/britishland-199-bishopsgate/03.jpg',
    details: [
    { label: 'Project', value: 'Britishland 199 Bishopsgate' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'Studio Ghazal' },
    { label: 'Project Size', value: '20k Sq. Ft' },
    { label: 'Completion', value: '14/02/2025' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ London collaborated with QOB and Studio Ghazal on three projects in the city for the client, British Land.',
    'The projects formed part of British Land’s ‘Work Ready’ programme, with the spaces being fitted out to a high specification and ready for immediate client occupation, as the name suggests.',
    'Each space totalled around 15,000 sq ft and featured a mixture of open-plan workstations, collaboration areas, quiet zones, meeting rooms, and breakout spaces.',
    'We specified products with a close eye on sustainability and flexibility, reflecting the changing nature of the modern office. The result gives the office a fresh, modern look and feel while maintaining a high level of functionality.',
    ],
  },
  {
    slug: 'britishland-155-bishopsgate',
    title: 'Britishland 155 Bishopsgate',
    sub: 'London HQ',
    images: ['/projects/britishland-155-bishopsgate/01.jpg', '/projects/britishland-155-bishopsgate/02.jpg', '/projects/britishland-155-bishopsgate/03.jpg', '/projects/britishland-155-bishopsgate/04.jpg', '/projects/britishland-155-bishopsgate/05.jpg', '/projects/britishland-155-bishopsgate/06.jpg', '/projects/britishland-155-bishopsgate/07.jpg', '/projects/britishland-155-bishopsgate/08.jpg', '/projects/britishland-155-bishopsgate/09.jpg', '/projects/britishland-155-bishopsgate/10.jpg'],
    cover: '/projects/britishland-155-bishopsgate/09.jpg',
    details: [
    { label: 'Project', value: 'Britishland 155 Bishopsgate' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'Studio Ghazal' },
    { label: 'Project Size', value: '19k Sq. Ft' },
    { label: 'Completion', value: '25/02/2020' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ London collaborated with QOB and Studio Ghazal on three projects in the city for the client, British Land.',
    'The projects formed part of British Land’s ‘Work Ready’ programme, with the spaces being fitted out to a high specification and ready for immediate client occupation, as the name suggests.',
    'Each space totalled around 15,000 sq ft and featured a mixture of open-plan workstations, collaboration areas, quiet zones, meeting rooms, and breakout spaces.',
    'We specified products with a close eye on sustainability and flexibility, reflecting the changing nature of the modern office. The result gives the office a fresh, modern look and feel while maintaining a high level of functionality.',
    ],
  },
  {
    slug: 'prime-depot',
    title: 'Prime Depot',
    sub: 'London HQ',
    images: ['/projects/prime-depot/01.jpg', '/projects/prime-depot/02.jpg', '/projects/prime-depot/03.jpg', '/projects/prime-depot/04.jpg', '/projects/prime-depot/05.jpg', '/projects/prime-depot/06.jpg', '/projects/prime-depot/07.jpg', '/projects/prime-depot/08.jpg', '/projects/prime-depot/09.jpg', '/projects/prime-depot/10.jpg', '/projects/prime-depot/11.jpg', '/projects/prime-depot/12.jpg'],
    cover: '/projects/prime-depot/cover.jpg',
    details: [
    { label: 'Project', value: 'Prime Depot' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'Defined Interiors' },
    { label: 'Project Size', value: '8k Sq. Ft' },
    { label: 'Completion', value: '01/03/2022' },
    { label: 'Project Location', value: '6a Austine Friars, London' },
    ],
    body: [
    'IPJ collaborated with Defined Interiors to deliver a refined and future‑focused headquarters for Prime Depot Ltd, creating a workspace that supports a growing team and reflects the company’s forward momentum. The London HQ balances thoughtful design with everyday practicality, using clean lines, natural light, and adaptable layouts to encourage productivity and effortless collaboration.',
    'To support staff engagement and well‑being, the design includes a series of versatile collaboration areas, private focus booths, and an inviting outdoor terrace for downtime.',
    ],
  },
  {
    slug: 'core-five',
    title: 'Core Five',
    sub: 'New Head Office',
    images: ['/projects/core-five/01.jpg', '/projects/core-five/02.jpg', '/projects/core-five/03.jpg', '/projects/core-five/04.jpg', '/projects/core-five/05.jpg', '/projects/core-five/06.jpg', '/projects/core-five/07.jpg', '/projects/core-five/08.jpg', '/projects/core-five/09.jpg', '/projects/core-five/10.jpg'],
    cover: '/projects/core-five/cover.jpg',
    details: [
    { label: 'Project', value: 'Core Five' },
    { label: 'Scope', value: 'New Head Office' },
    { label: 'Designer/Architect', value: 'HLW' },
    { label: 'Project Size', value: '18,000 sq ft' },
    { label: 'Completion', value: '01/03/2025' },
    { label: 'Project Location', value: 'South Bank Central, London' },
    ],
    body: [
    'IPJ was engaged as furniture consultants to support Core Five’s relocation to their new headquarters, uniting the London team on a single 18,000 sq ft floor. The new space prioritizes connectivity, collaboration, and flexibility—key elements of Core Five’s dynamic culture.',
    'Working in collaboration with HLW and BW, IPJ delivered a bespoke furniture package that embodies Core Five’s values and sustainability goals. The workspace features a thoughtful mix of refurbished pieces, responsibly sourced materials, and agile zones to accommodate various work styles.',
    'With panoramic views of London and a future-ready design, the result is a people-first environment that not only enhances the daily work experience but also supports long-term growth and innovation.',
    ],
  },
  {
    slug: 'revcap',
    title: 'REVCAP',
    sub: 'London HQ',
    images: ['/projects/revcap/01.jpg', '/projects/revcap/02.jpg', '/projects/revcap/03.jpg', '/projects/revcap/04.jpg', '/projects/revcap/05.jpg', '/projects/revcap/06.jpg', '/projects/revcap/07.jpg', '/projects/revcap/08.jpg', '/projects/revcap/09.jpg'],
    cover: '/projects/revcap/cover.jpg',
    details: [
    { label: 'Project', value: 'REVCAP' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'Morey Smith' },
    { label: 'Project Size', value: '15k Sq. Ft' },
    { label: 'Completion', value: '01/03/2022' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ partnered with REVCAP and Morey Smith to design a dynamic, contemporary headquarters in the heart of Fitzrovia that accommodates REVCAP’s expanding team. This design-led workspace embodies a seamless blend of function and style, with an emphasis on natural light and open, flexible spaces that encourage collaboration.',
    'A striking raw steel and mesh staircase, with a bespoke leather balustrade, forms the focal point of the space, creating a vertical connection between floors and inspiring movement and interaction among teams.',
    'To enhance employee engagement and well-being, the design incorporates dedicated collaborative zones and private phone booths, along with a tranquil outdoor terrace for relaxation. Wellness facilities and fitness areas promote an active work-life balance, ensuring the space caters to both productivity and health.',
    'The project was named a finalist at the Mixology23 Project of the Year Award: Workplace Interiors (15k sq. ft), celebrating the innovative and thoughtfully crafted environment that defines REVCAP’s new home.',
    ],
  },
  {
    slug: 'eu-networks',
    title: 'EU Networks',
    sub: 'Canary Wharf, London',
    images: ['/projects/eu-networks/01.jpg', '/projects/eu-networks/02.jpg', '/projects/eu-networks/03.jpg', '/projects/eu-networks/04.jpg', '/projects/eu-networks/05.jpg', '/projects/eu-networks/06.jpg', '/projects/eu-networks/07.jpg'],
    cover: '/projects/eu-networks/07.jpg',
    details: [
    { label: 'Project', value: 'EU Networks' },
    { label: 'Scope', value: 'Canary Wharf, London' },
    { label: 'Designer/Architect', value: 'MCM' },
    { label: 'Project Size', value: '15k Sq. Ft' },
    { label: 'Completion', value: '01/11/2023' },
    { label: 'Project Location', value: '01/11/2023' },
    ],
    body: [
    'IPJ London had the privilege of collaborating closely with euNetworks and MCM on a key project involving the design and fit-out of a new office space.',
    'This initiative came on the heels of euNetworks’ decision to exercise a lease break during the pandemic, resulting in their London-based staff working from home. As the company prepared to acquire a new office to accommodate a hybrid working model, MCM was appointed to guide the process.',
    'MCM’s role was integral in identifying the evolving work patterns and specific requirements that would best support the staff while meeting business needs. Their expertise in predicting the space required for a modern, flexible working environment was critical in determining the right size and layout for the new office.',
    'Once the site selection process was underway, MCM assisted with the due diligence process, ultimately helping to select a prime location in Canary Wharf. Following the selection, MCM took charge of the full design and fit-out process.',
    'After a formal tender process, IPJ London was appointed as the main furniture provider for the project. IPJ successfully delivered a range of tailored solutions, including open-plan sit/stand desks, collaborative neighbourhoods designed to foster connection and innovation, and fully equipped boardrooms and meeting spaces designed to bridge the gap between the UK and the wider European offices.',
    'The outcome of this collaboration is a dynamic, flexible office space that perfectly balances the needs of the business and its staff, fostering collaboration and productivity in a modern hybrid work environment.',
    ],
  },
  {
    slug: 'wsgr',
    title: 'WSGR',
    sub: 'London HQ',
    images: ['/projects/wsgr/01.jpg', '/projects/wsgr/02.jpg', '/projects/wsgr/03.jpg', '/projects/wsgr/04.jpg', '/projects/wsgr/05.jpg', '/projects/wsgr/06.jpg', '/projects/wsgr/07.jpg', '/projects/wsgr/08.jpg', '/projects/wsgr/09.jpg', '/projects/wsgr/10.jpg'],
    cover: '/projects/wsgr/cover.jpg',
    details: [
    { label: 'Project', value: 'WSGR' },
    { label: 'Scope', value: 'London HQ' },
    { label: 'Designer/Architect', value: 'M Moser' },
    { label: 'Project Size', value: '30k Sq. Ft' },
    { label: 'Completion', value: '01/03/2024' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ collaborated closely with the client and M Moser to facilitate a successful relocation to Eden House, a BREEAM ‘Excellent’ and EPC A-rated building. This environmentally advanced facility is equipped with on-site renewable energy generation, aligning with sustainability goals.',
    'To minimize the project’s embodied carbon impact, all furniture and materials were carefully selected based on Environmental Product Declarations (EPDs), ensuring an environmentally responsible approach.',
    'The new office design prioritises privacy and focus with single occupancy offices, while also accommodating visiting staff in additional private spaces. A thoughtful combination of informal lounge areas and traditional meeting rooms provides functionality and flexibility, supporting a variety of work styles.',
    'Employee wellness was a central focus, with the inclusion of dedicated spaces such as a parent’s room, a zen room, and a reflection room. These features foster a supportive and caring workplace culture, enhancing overall employee well-being.',
    ],
  },
  {
    slug: 'everest-madrid',
    title: 'Everest Madrid',
    sub: 'New Headquarters',
    images: ['/projects/everest-madrid/01.jpg', '/projects/everest-madrid/02.jpg', '/projects/everest-madrid/03.jpg', '/projects/everest-madrid/04.jpg', '/projects/everest-madrid/05.jpg', '/projects/everest-madrid/06.jpg', '/projects/everest-madrid/07.jpg', '/projects/everest-madrid/08.jpg', '/projects/everest-madrid/09.jpg', '/projects/everest-madrid/10.jpg'],
    cover: '/projects/everest-madrid/08.jpg',
    details: [
    { label: 'Project', value: 'Everest Madrid' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'Various' },
    { label: 'Project Size', value: '2,000 to 35,000 sq feet' },
    { label: 'Completion', value: '02/02/2024' },
    { label: 'Project Location', value: 'Europe' },
    ],
    body: [
    'Insurance provider Everest has been a landmark IPJ client for 10 over years. We’ve supplied furniture to offices in London, Dublin, Rotterdam, Zurich, Madrid and Paris. The projects have been of varying size from 2k sq ft to 35k sq ft.',
    'IPJ was even able to maintain our ongoing support throughout the Covid-19 pandemic. We completed a home worker supply project, providing Everest employees with a workstation, task and monitor arm solution for their working at home needs.',
    'We’ve recently worked closely with the facilities team to deliver projects for the insurance and reinsurance departments in Everest’s London office and across Europe.',
    ],
  },
  {
    slug: 'aveva',
    title: 'Aveva',
    sub: 'New Headquarters',
    images: ['/projects/aveva/01.jpg', '/projects/aveva/02.jpg', '/projects/aveva/03.jpg', '/projects/aveva/04.jpg', '/projects/aveva/05.jpg', '/projects/aveva/06.jpg', '/projects/aveva/07.jpg', '/projects/aveva/08.jpg', '/projects/aveva/09.jpg', '/projects/aveva/10.jpg'],
    cover: '/projects/aveva/01.jpg',
    details: [
    { label: 'Project', value: 'Aveva' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'Built' },
    { label: 'Project Size', value: '10,000 sq feet' },
    { label: 'Completion', value: '12/12/2019' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ was engaged to carry out the technical design and construction of software giant Aveva’s new London headquarters at Level 5, 30 Cannon St. The scope of work comprised a new Cat B fit out from base build, incorporating eleven meeting rooms, a briefing centre, board room, kitchen/lunch area, various breakout and informal collaboration areas as well as an open plan office area for 42 employees.',
    ],
  },
  {
    slug: 'am-fresh',
    title: 'AM Fresh',
    sub: 'New Headquarters',
    images: ['/projects/am-fresh/01.jpg', '/projects/am-fresh/02.jpg', '/projects/am-fresh/03.jpg', '/projects/am-fresh/04.jpg', '/projects/am-fresh/05.jpg', '/projects/am-fresh/06.jpg', '/projects/am-fresh/07.jpg', '/projects/am-fresh/08.jpg', '/projects/am-fresh/09.jpg', '/projects/am-fresh/10.jpg', '/projects/am-fresh/11.jpg', '/projects/am-fresh/12.jpg'],
    cover: '/projects/am-fresh/07.jpg',
    details: [
    { label: 'Project', value: 'AM Fresh' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'Marta Palacin' },
    { label: 'Project Size', value: '3,122 sq feet' },
    { label: 'Completion', value: '12/02/2024' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ was appointed by produce powerhouse AM Fresh to supply and install furniture for its move to York Way.',
    'Items supplied on the project included workstations, task seating, storage, meeting furniture, meeting pods and all loose furniture. The project was delivered on time and on budget, and the AM Fresh team was thrilled with the finished product.',
    ],
  },
  {
    slug: 'holland-green',
    title: 'Holland Green',
    sub: 'Residential',
    images: ['/projects/holland-green/01.jpg', '/projects/holland-green/02.jpg', '/projects/holland-green/03.jpg', '/projects/holland-green/04.jpg', '/projects/holland-green/05.jpg', '/projects/holland-green/06.jpg', '/projects/holland-green/07.jpg', '/projects/holland-green/08.jpg', '/projects/holland-green/09.jpg'],
    cover: '/projects/holland-green/02.jpg',
    details: [
    { label: 'Project', value: 'Holland Green' },
    { label: 'Scope', value: 'Residential' },
    { label: 'Designer/Architect', value: 'Banda Property' },
    { label: 'Project Size', value: '4,300 sq feet' },
    { label: 'Completion', value: 'N/A' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ worked closely with Banda Property on the refurbishment of this London apartment. We were asked to source and procure all the items for the living/dining area and bedrooms. We added significant value by sourcing and providing the highest quality products to suit the overall budget, and completed the project on schedule. Products supplied included lighting, furniture, rugs, plants and accessories.',
    ],
  },
  {
    slug: 'petersham-road',
    title: 'Petersham Road',
    sub: 'Marketing Suite',
    images: ['/projects/petersham-road/01.jpg', '/projects/petersham-road/02.jpg', '/projects/petersham-road/03.jpg', '/projects/petersham-road/04.jpg', '/projects/petersham-road/05.jpg', '/projects/petersham-road/06.jpg'],
    cover: '/projects/petersham-road/01.jpg',
    details: [
    { label: 'Project', value: 'Petersham Road' },
    { label: 'Scope', value: 'Marketing Suite' },
    { label: 'Designer/Architect', value: 'Banda Property' },
    { label: 'Project Size', value: '2,200 sq feet' },
    { label: 'Completion', value: '16/04/2018' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ was appointed by Banda to assist with the procurement and furnishing of the Show Apartment in the Richmond Brewery Development. Working closely with the Banda team on a very short time frame, we selected and procured all furniture, lighting, accessories and plants to dress the apartment ready for viewings. This was a landmark project for IPJ – our first foray into the Residential sector, and one we’re very proud of.',
    ],
  },
  {
    slug: 'sanofi',
    title: 'Sanofi',
    sub: 'New Headquarters',
    images: ['/projects/sanofi/01.jpg', '/projects/sanofi/02.jpg', '/projects/sanofi/03.jpg', '/projects/sanofi/04.jpg', '/projects/sanofi/05.jpg', '/projects/sanofi/06.jpg', '/projects/sanofi/07.jpg', '/projects/sanofi/08.jpg', '/projects/sanofi/09.jpg', '/projects/sanofi/10.jpg', '/projects/sanofi/11.jpg', '/projects/sanofi/12.jpg', '/projects/sanofi/13.jpg'],
    cover: '/projects/sanofi/01.jpg',
    details: [
    { label: 'Project', value: 'Sanofi' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'HLW' },
    { label: 'Project Size', value: '80,000.00 sq feet' },
    { label: 'Completion', value: '05/07/2019' },
    { label: 'Project Location', value: 'Reading' },
    ],
    body: [
    'IPJ was appointed to deliver and install a modern and dynamic furniture package for Sanofi. Our focus was on providing new furniture for spaces that allowed Sanofi’s team to work in a productive way while maintaining a healthy work life balance. We furnished all four floors with innovative, functional products. It was really rewarding to make such a significant contribution to successfully delivering such a fantastic project for the entire team.',
    ],
  },
  {
    slug: 'global-energy-supplier',
    title: 'Global Energy Supplier',
    sub: 'New Headquarters',
    images: ['/projects/global-energy-supplier/01.jpg', '/projects/global-energy-supplier/02.jpg', '/projects/global-energy-supplier/03.jpg', '/projects/global-energy-supplier/04.jpg', '/projects/global-energy-supplier/05.jpg', '/projects/global-energy-supplier/06.jpg', '/projects/global-energy-supplier/07.jpg', '/projects/global-energy-supplier/08.jpg'],
    cover: '/projects/global-energy-supplier/02.jpg',
    details: [
    { label: 'Project', value: 'Global Energy Supplier' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'Hassell Studio' },
    { label: 'Project Size', value: '120,000 sq feet' },
    { label: 'Completion', value: '12/11/2015' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ was appointed by this client on a consultancy contract and worked on a fee basis. We were tasked with moving the client out of their existing office in Paddington Basin to a new home in St James Square. This process was reasonably complex as there was some re-use of furniture in the new space, along with product sales and disposal where required.',
    'We worked closely with the architects to produce a full detailed furniture schedule for the eight floors of the new building. These areas included reception furniture, front of house and back of house meeting rooms, admin workstations, full executive team floor with workwalls, bespoke joinery and high end loose seating. Other areas supplied were restaurants, outdoor terrace, client break out area and quiet areas.',
    ],
  },
  {
    slug: 'intermediate-capital-group',
    title: 'Intermediate Capital Group',
    sub: 'New Headquarters',
    images: ['/projects/intermediate-capital-group/01.jpg', '/projects/intermediate-capital-group/02.jpg', '/projects/intermediate-capital-group/03.jpg', '/projects/intermediate-capital-group/04.jpg', '/projects/intermediate-capital-group/05.jpg', '/projects/intermediate-capital-group/06.jpg', '/projects/intermediate-capital-group/07.jpg', '/projects/intermediate-capital-group/08.jpg', '/projects/intermediate-capital-group/09.jpg', '/projects/intermediate-capital-group/10.jpg', '/projects/intermediate-capital-group/11.jpg', '/projects/intermediate-capital-group/12.jpg', '/projects/intermediate-capital-group/13.jpg', '/projects/intermediate-capital-group/14.jpg'],
    cover: '/projects/intermediate-capital-group/14.jpg',
    details: [
    { label: 'Project', value: 'Intermediate Capital Group' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'HLW' },
    { label: 'Project Size', value: '40,000 sq feet' },
    { label: 'Completion', value: '29/09/2020' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ were successfully awarded the tender contract in January 2020 and were responsible for the entire furniture procurement, delivery and Installation. Several mock ups and showroom visits were organised.',
    ],
  },
  {
    slug: 'adi',
    title: 'ADI',
    sub: 'New Office',
    images: ['/projects/adi/01.jpg', '/projects/adi/02.jpg', '/projects/adi/03.jpg', '/projects/adi/04.jpg', '/projects/adi/05.jpg', '/projects/adi/06.jpg', '/projects/adi/07.jpg', '/projects/adi/08.jpg', '/projects/adi/09.jpg', '/projects/adi/10.jpg'],
    cover: '/projects/adi/02.jpg',
    details: [
    { label: 'Project', value: 'ADI' },
    { label: 'Scope', value: 'New Office' },
    { label: 'Designer/Architect', value: 'Cushman & Wakefield' },
    { label: 'Project Size', value: '15,000 sq feet' },
    { label: 'Completion', value: '03/06/2019' },
    { label: 'Project Location', value: 'West London' },
    ],
    body: [
    'IPJ worked with Analog Devices alongside Cushman & Wakefield to specify, procure and supply furniture for its new office in The Record Store in Hayes, West London. Products we supplied on the project included Vitra, Moroso, Knoll Studio, Brunner, Naughtone, Humanscale, Hitch Mylius, Cambridge Park, Task Systems and Bisley.',
    ],
  },
  {
    slug: 'coverys',
    title: 'Coverys',
    sub: 'New Headquarters',
    images: ['/projects/coverys/01.jpg', '/projects/coverys/02.jpg', '/projects/coverys/03.jpg', '/projects/coverys/04.jpg', '/projects/coverys/05.jpg', '/projects/coverys/06.jpg', '/projects/coverys/07.jpg', '/projects/coverys/08.jpg', '/projects/coverys/09.jpg', '/projects/coverys/10.jpg', '/projects/coverys/11.jpg', '/projects/coverys/12.jpg'],
    cover: '/projects/coverys/07.jpg',
    details: [
    { label: 'Project', value: 'Coverys' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'HLW' },
    { label: 'Project Size', value: '1,500m²' },
    { label: 'Completion', value: '01/04/2019' },
    { label: 'Project Location', value: 'London' },
    ],
    body: [
    'IPJ partnered with Coverys and HLW to design a dynamic, contemporary headquarters in the heart of London',
    'Coverys’ new London headquarters needed to balance functionality with a refined, professional feel – supporting both their team and their specialist work in medical liability and healthcare reinsurance. Working with HLW, BW Workplace, and Watkins Payne, we supplied and delivered all furniture, including workstations, seating, storage, meeting spaces, and loose items – ensuring every detail aligned with the design brief.',
    'Bringing together quality, comfort, and practicality, the project was delivered on time, on budget, and to a standard that left the client genuinely delighted with their new space.',
    ],
  },
  {
    slug: 'farsound',
    title: 'Farsound',
    sub: 'New Headquarters',
    images: ['/projects/farsound/01.jpg', '/projects/farsound/02.jpg', '/projects/farsound/03.jpg', '/projects/farsound/04.jpg', '/projects/farsound/05.jpg', '/projects/farsound/06.jpg', '/projects/farsound/07.jpg', '/projects/farsound/08.jpg', '/projects/farsound/09.jpg', '/projects/farsound/10.jpg', '/projects/farsound/11.jpg'],
    cover: '/projects/farsound/10.jpg',
    details: [
    { label: 'Project', value: 'Farsound' },
    { label: 'Scope', value: 'New Headquarters' },
    { label: 'Designer/Architect', value: 'Birch Freeman' },
    { label: 'Project Size', value: '30,000 sq ft' },
    { label: 'Completion', value: '25/01/23' },
    { label: 'Project Location', value: 'TBA' },
    ],
    body: [
    'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.',
    ],
  },
  {
    slug: 'local-government-association',
    title: 'Local Government Association',
    sub: 'Office Refurbishment',
    images: ['/projects/local-government-association/01.jpg', '/projects/local-government-association/02.jpg', '/projects/local-government-association/03.jpg', '/projects/local-government-association/04.jpg', '/projects/local-government-association/05.jpg', '/projects/local-government-association/06.jpg', '/projects/local-government-association/07.jpg'],
    cover: '/projects/local-government-association/03.jpg',
    details: [
    { label: 'Project', value: 'Local Government Association' },
    { label: 'Scope', value: 'Office Refurbishment' },
    { label: 'Designer/Architect', value: 'Hawkins Brown' },
    { label: 'Project Size', value: '5,600m²' },
    { label: 'Completion', value: 'N/A' },
    { label: 'Project Location', value: 'N/A' },
    ],
    body: [
    'Appointed by BW Workplace and working with Hawkins Brown Architects, we provided 5 floors of office furniture which included the supply and installation of desking, chairs, boardroom meeting tables, lockers, storage wall, curtains, reception seating, breakout spaces, conference hall seating and lecterns.',
    'Our Installation of furniture was coordinated with other trades to ensure we handed over each floor within BW and the client’s specific timeline. With no access to an internal goods lift we used external caged hoists to deliver furniture to each floor.',
    ],
  },
]

export const PROJECT_SLUGS = PROJECTS.map((p) => p.slug)

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
