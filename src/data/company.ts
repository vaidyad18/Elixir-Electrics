export const company = {
  name: 'Elixir Engineering & Electrical Industries',
  shortName: 'Elixir Engg. & Electricals Industries',
  brand: 'V-Safe',
  established: '2001',
  address: {
    line1: '93/18 Gali No. 1A Industrial Area',
    line2: 'Mundka, New Delhi-110041',
    street: '93/18 Gali No. 1A Industrial Area, Mundka',
    city: 'New Delhi',
    postalCode: '110041',
  },
  phones: [
    { display: '+91 9891662570', href: 'tel:+919891662570' },
    { display: '+91-8287052548', href: 'tel:+918287052548' },
  ],
  email: 'cm@elixirelectric.com',
  whatsapp: 'https://wa.me/919891662570',
  /** The original site's Twitter and LinkedIn icons had no company profile behind them. Add real addresses here. */
  social: [{ name: 'Facebook', href: 'https://www.facebook.com/Elixir-electric-V-Safe-105087514278710/' }],
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.415263937049!2d77.01886211418962!3d28.67722208240014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05212a930f2d%3A0xe9f8d968292a6b4!2sElixir%20Engg.%20%26%20Electricals%20Industries!5e0!3m2!1sen!2sin!4v1645271266898!5m2!1sen!2sin',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Elixir%20Engg.%20%26%20Electricals%20Industries%2C%20Mundka%2C%20New%20Delhi%20110041',
} as const;

export const profile =
  'Established in 2001, Elixir Engineering & Electrical Industries started with the aim of engaging in sheet metal and plastic components of MCB. It is now moving ahead at a scorching pace, and manufactures various types of low voltage switchgear and protection devices such as MCB and others, catering to various OEMs like GM, Elleys, Fybros, Salzer and Cona, and also doing export.';

export const oems = ['GM', 'Elleys', 'Fybros', 'Salzer', 'Cona'] as const;

export const qualityPolicy =
  'More than business relationships, we value quality, partnership and work to reach the goals you have set for yourselves, with decisive and dedicated support and actions.';

export const facility = {
  paragraphs: [
    'Presently the company has its manufacturing facility in a completely separate building with a built-up area of about 20,000 sq. ft, in an industrial area at Mundka, New Delhi.',
    'It is equipped with an innovative assembly set-up for all the above products, with an installed capacity of 5.0+ lakh poles of MCB per month and manpower of 150+, assisted by a team of senior engineering professionals from the industry.',
  ],
  disciplines: ['Electricals', 'Electronics', 'Mechanical', 'Tool engineering', 'Product designing'],
  figures: [
    { label: 'Established', value: '2001' },
    { label: 'Installed capacity', value: '5.0+ lakh', unit: 'MCB poles per month' },
    { label: 'Built-up area', value: '20,000', unit: 'sq. ft, approx.' },
    { label: 'Manpower', value: '150+' },
  ],
  manufactures: ['MCBs', 'MMCBs', 'Isolator', 'RCCBs', 'Mini changeover switch', 'DBs', 'DP enclosure with MCB'],
} as const;

export const coreCompetence = [
  'Sheet metal components',
  'Conventional MCBs',
  'Modular MCB',
  'DP enclosures with MCB',
  'Isolators',
  'Plastic components',
  'Mini changeover switches',
  'RCCBs (developing, in pipeline)',
] as const;

export const features = [
  'Easy to install',
  'Easy to operate',
  'Overload and short circuit protection',
  'MCB mechanism design for longer life',
  'Convenience of MCB mounting',
  'Easy replacement in the DIN rail',
  'Compact and space saving design',
  'Cost effective',
  'Energy saving',
  'IP-20 degree of protection (finger-touch safe)',
] as const;

/** Homepage counters, exactly as authored on the original site. */
export const milestones = [
  { value: '1226', label: 'Happy clients' },
  { value: '3', label: 'Categories' },
  { value: '12', label: 'Products' },
] as const;
