export const ministerData = {
  name: { en: 'Dr. K.G. Arunraj MBBS., Ex. IRS', ta: 'Dr. K.G. Arunraj MBBS., Ex. IRS' },
  title: { en: 'Party General Secretary for Policy Outreach', ta: 'Party General Secretary for Policy Outreach' },
  secondaryTitle: { en: 'Public Representative, Tamil Nadu', ta: 'Public Representative, Tamil Nadu' },
  constituency: { en: '', ta: '' },
  party: { en: 'Tamilaga Vettri Kazhagam (TVK)', ta: 'Tamilaga Vettri Kazhagam (TVK)' },
  photo: '/images/minister.png',
  heroPhoto: '/images/minister-hero.png',
  stats: [
    { value: '24x7', labelEn: 'Public Access', labelTa: 'Public Access' },
    { value: '120+', labelEn: 'Constituency Requests Tracked', labelTa: 'Constituency Requests Tracked' },
    { value: '50K+', labelEn: 'People Reached', labelTa: 'People Reached' },
    { value: '6', labelEn: 'Priority Welfare Areas', labelTa: 'Priority Welfare Areas' }
  ],
  achievements: [
    {
      icon: 'Building2',
      titleEn: 'Constituency Infrastructure Focus',
      titleTa: 'Constituency Infrastructure Focus',
      descEn: 'Roads, public facilities, drinking water access, and civic works are tracked as priority public service commitments.',
      descTa: 'Roads, public facilities, drinking water access, and civic works are tracked as priority public service commitments.'
    },
    {
      icon: 'GraduationCap',
      titleEn: 'Youth and Education Support',
      titleTa: 'Youth and Education Support',
      descEn: 'The platform highlights education assistance, skill development, and youth employment pathways for local families.',
      descTa: 'The platform highlights education assistance, skill development, and youth employment pathways for local families.'
    },
    {
      icon: 'HeartHandshake',
      titleEn: 'Accessible Public Grievance Support',
      titleTa: 'Accessible Public Grievance Support',
      descEn: 'Citizens can identify office services, welfare information, and appointment pathways without searching through scattered channels.',
      descTa: 'Citizens can identify office services, welfare information, and appointment pathways without searching through scattered channels.'
    },
    {
      icon: 'Users',
      titleEn: 'Community-Centered Political Work',
      titleTa: 'Community-Centered Political Work',
      descEn: "The public website reflects TVK's people-first identity with transparent communication and clear service routes.",
      descTa: "The public website reflects TVK's people-first identity with transparent communication and clear service routes."
    }
  ],
  schemes: [
    {
      icon: 'HeartHandshake',
      nameEn: 'Chief Minister Comprehensive Health Insurance Scheme',
      nameTa: 'Chief Minister Comprehensive Health Insurance Scheme',
      descEn: 'Health insurance support for eligible families through approved hospitals and government channels.',
      descTa: 'Health insurance support for eligible families through approved hospitals and government channels.',
      link: 'https://www.cmchistn.com/'
    },
    {
      icon: 'GraduationCap',
      nameEn: 'Pudhumai Penn Scheme',
      nameTa: 'Pudhumai Penn Scheme',
      descEn: 'Education support for girl students continuing higher education in Tamil Nadu.',
      descTa: 'Education support for girl students continuing higher education in Tamil Nadu.',
      link: 'https://www.tn.gov.in/'
    },
    {
      icon: 'Home',
      nameEn: 'Kalaignar Magalir Urimai Thogai',
      nameTa: 'Kalaignar Magalir Urimai Thogai',
      descEn: 'Monthly rights assistance for eligible women heads of households.',
      descTa: 'Monthly rights assistance for eligible women heads of households.',
      link: 'https://www.tn.gov.in/'
    },
    {
      icon: 'Wheat',
      nameEn: 'Farmer Welfare Assistance',
      nameTa: 'Farmer Welfare Assistance',
      descEn: 'Access points for agriculture support, crop assistance, and local welfare facilitation.',
      descTa: 'Access points for agriculture support, crop assistance, and local welfare facilitation.',
      link: 'https://www.tn.gov.in/'
    },
    {
      icon: 'Bus',
      nameEn: 'Public Mobility Support',
      nameTa: 'Public Mobility Support',
      descEn: 'Information support for transport benefits, student mobility, and public access services.',
      descTa: 'Information support for transport benefits, student mobility, and public access services.',
      link: 'https://www.tn.gov.in/'
    },
    {
      icon: 'BriefcaseBusiness',
      nameEn: 'Youth Employment and Skill Camps',
      nameTa: 'Youth Employment and Skill Camps',
      descEn: 'Guidance for skill programs, employment camps, and constituency-level youth support.',
      descTa: 'Guidance for skill programs, employment camps, and constituency-level youth support.',
      link: 'https://www.tn.gov.in/'
    }
  ],
  appointmentPageUrl: '/appointment'
};

export type MinisterData = typeof ministerData;
