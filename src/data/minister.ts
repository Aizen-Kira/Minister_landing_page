export const ministerData = {
  name: { en: 'Hon. [Minister Name]', ta: 'மதிப்பிற்குரிய [அமைச்சர் பெயர்]' },
  title: { en: 'Minister for [Portfolio]', ta: '[துறை] அமைச்சர்' },
  constituency: { en: '[Constituency Name]', ta: '[தொகுதி பெயர்]' },
  party: { en: '[Party Name]', ta: '[கட்சி பெயர்]' },
  photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  heroImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80',
  stats: [
    { value: '5+', labelEn: 'Years of Service', labelTa: 'சேவை ஆண்டுகள்' },
    { value: '120+', labelEn: 'Projects Completed', labelTa: 'திட்டங்கள் நிறைவு' },
    { value: '50K+', labelEn: 'Beneficiaries', labelTa: 'பயனாளிகள்' },
    { value: '3', labelEn: 'Awards Received', labelTa: 'விருதுகள்' }
  ],
  achievements: [
    { icon: 'Building2', titleEn: 'Infrastructure Development', titleTa: 'உள்கட்டமைப்பு வளர்ச்சி', descEn: 'Placeholder - describe key infrastructure achievement.', descTa: 'இடமாற்றி - முக்கிய உள்கட்டமைப்பு சாதனையை விவரிக்கவும்.' },
    { icon: 'GraduationCap', titleEn: 'Education Access', titleTa: 'கல்வி அணுகல்', descEn: 'Placeholder - outline school, scholarship, or skill-development work.', descTa: 'இடமாற்றி - பள்ளி, உதவித்தொகை அல்லது திறன் மேம்பாட்டு பணிகளை சேர்க்கவும்.' },
    { icon: 'Stethoscope', titleEn: 'Public Health Initiatives', titleTa: 'பொது சுகாதார முயற்சிகள்', descEn: 'Placeholder - describe health camps, facilities, or emergency support.', descTa: 'இடமாற்றி - சுகாதார முகாம்கள், வசதிகள் அல்லது அவசர உதவியை விவரிக்கவும்.' },
    { icon: 'Leaf', titleEn: 'Sustainable Development', titleTa: 'நிலையான வளர்ச்சி', descEn: 'Placeholder - highlight water, sanitation, and green initiatives.', descTa: 'இடமாற்றி - நீர், சுகாதாரம் மற்றும் பசுமை முயற்சிகளை குறிப்பிடவும்.' }
  ],
  schemes: [
    { icon: 'HeartHandshake', nameEn: 'Scheme Name', nameTa: 'திட்ட பெயர்', descEn: 'Placeholder - describe who benefits and how to apply.', descTa: 'இடமாற்றி - யார் பயன் அடைகிறார்கள், எப்படி விண்ணப்பிக்கலாம்.', link: 'https://www.tn.gov.in' },
    { icon: 'Home', nameEn: 'Housing Support', nameTa: 'வீட்டு வசதி உதவி', descEn: 'Placeholder - add housing eligibility and office details.', descTa: 'இடமாற்றி - வீட்டு தகுதி மற்றும் அலுவலக விவரங்கள்.', link: 'https://www.tn.gov.in' },
    { icon: 'Bus', nameEn: 'Transport Assistance', nameTa: 'போக்குவரத்து உதவி', descEn: 'Placeholder - add commuter and student support details.', descTa: 'இடமாற்றி - பயணிகள் மற்றும் மாணவர் உதவி விவரங்கள்.', link: 'https://www.tn.gov.in' },
    { icon: 'Wheat', nameEn: 'Farmer Welfare', nameTa: 'விவசாயி நலன்', descEn: 'Placeholder - explain subsidy and service center process.', descTa: 'இடமாற்றி - மானியம் மற்றும் சேவை மைய செயல்முறை.', link: 'https://www.tn.gov.in' },
    { icon: 'BriefcaseBusiness', nameEn: 'Youth Employment', nameTa: 'இளைஞர் வேலைவாய்ப்பு', descEn: 'Placeholder - describe training, camps, and application steps.', descTa: 'இடமாற்றி - பயிற்சி, முகாம்கள் மற்றும் விண்ணப்ப படிகள்.', link: 'https://www.tn.gov.in' },
    { icon: 'Users', nameEn: 'Women Welfare', nameTa: 'பெண்கள் நலன்', descEn: 'Placeholder - describe self-help group and benefit access.', descTa: 'இடமாற்றி - சுயஉதவி குழு மற்றும் நலன்கள் அணுகல்.', link: 'https://www.tn.gov.in' }
  ],
  news: Array.from({ length: 6 }, (_, index) => ({
    date: `2025-0${Math.floor(index / 2) + 1}-${String(index + 1).padStart(2, '0')}`,
    titleEn: `News Headline Placeholder ${index + 1}`,
    titleTa: `செய்தி தலைப்பு இடமாற்றி ${index + 1}`,
    image: `https://images.unsplash.com/photo-${['1529107386315-e1a2ed48a620', '1495020689067-958852a7765e', '1582213782179-e0d53f98f2ca', '1517048676732-d65bc937f952', '1556761175-b413da4baf72', '1561489396-888724a1543d'][index]}?auto=format&fit=crop&w=900&q=80`,
    link: '#'
  })),
  gallery: Array.from({ length: 12 }, (_, index) => ({
    src: `https://images.unsplash.com/photo-${['1521737604893-d14cc237f11d', '1517048676732-d65bc937f952', '1556761175-b413da4baf72', '1529107386315-e1a2ed48a620', '1495020689067-958852a7765e', '1582213782179-e0d53f98f2ca', '1561489396-888724a1543d', '1521791136064-7986c2920216', '1551836022-d5d88e9218df', '1543269865-cbf427effbad', '1558403194-611308249627', '1573164713988-8665fc963095'][index]}?auto=format&fit=crop&w=900&q=80`,
    alt: `Public event placeholder ${index + 1}`
  })),
  contact: {
    office: '[Office Address], Tamil Nadu - [PIN]',
    phone: '+91 XXXXX XXXXX',
    email: 'office@[minister-domain].gov.in',
    socialX: 'https://twitter.com/placeholder',
    socialFB: 'https://facebook.com/placeholder',
    socialYT: 'https://youtube.com/placeholder'
  },
  appointmentPageUrl: '/appointment'
};

export type MinisterData = typeof ministerData;
