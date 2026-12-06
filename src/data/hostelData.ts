export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  iconName:
    | 'bed'
    | 'utensils'
    | 'wifi'
    | 'shield'
    | 'bookOpen'
    | 'library'
    | 'flame'
    | 'washingMachine';
}

export interface DocumentItem {
  id: string;
  code: string;
  name: string;
  purpose: string;
  issuingAuthority: string;
}

export interface SpacePhoto {
  id: string;
  category: 'rooms' | 'mess' | 'study' | 'campus';
  categoryLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  specs: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'free-stay',
    title: 'Free Stay',
    description: 'Clean shared rooms with individual cot, mattress, study desk, and lockable steel cupboard.',
    detail: 'Zero hostel rent or room maintenance fee',
    iconName: 'bed',
  },
  {
    id: 'free-food',
    title: 'Free Food',
    description: 'Nutritious, freshly cooked vegetarian meals served daily including breakfast, lunch, evening snacks, and dinner.',
    detail: 'Menu monitored weekly by Warden & Mess Committee',
    iconName: 'utensils',
  },
  {
    id: 'free-wifi',
    title: 'Free WiFi',
    description: 'Filtered high-speed campus Wi-Fi network supporting online classes, exam portals, and digital coursework.',
    detail: 'Available across study hall and residential wings',
    iconName: 'wifi',
  },
  {
    id: 'security-cctv',
    title: '24x7 Security & CCTV',
    description: 'Round-the-clock female security guards, biometric attendance entry, and CCTV monitoring at all gates and corridors.',
    detail: 'Full-time Lady Warden residing on campus',
    iconName: 'shield',
  },
  {
    id: 'study-room',
    title: 'Study Room',
    description: 'Quiet, bright dedicated reading hall equipped with individual desks, proper lighting, and ceiling fans.',
    detail: 'Supervised evening study hours from 6:30 PM to 9:30 PM',
    iconName: 'bookOpen',
  },
  {
    id: 'library',
    title: 'Library',
    description: 'Well-stocked reference library with 10th, PUC, and Degree textbooks, Kannada/English dailies, and competitive exam guides.',
    detail: 'Free book borrowing for the full academic year',
    iconName: 'library',
  },
  {
    id: 'hot-water',
    title: 'Hot Water',
    description: 'Solar-heated continuous hot water supply available in bathing blocks early morning and evening.',
    detail: 'Eco-friendly solar thermal water system',
    iconName: 'flame',
  },
  {
    id: 'washing-machine',
    title: 'Washing Machine',
    description: 'Dedicated laundry utility room equipped with automatic washing machines and covered drying terraces.',
    detail: 'Scheduled wing-wise access for all residents',
    iconName: 'washingMachine',
  },
];

export const ELIGIBILITY_RULES = [
  {
    number: '01',
    title: 'Girl Student in 10th, PUC, or Degree',
    summary: 'Open exclusively to female students enrolled full-time in 10th Standard (SSLC), 1st/2nd PUC, or Undergraduate Degree courses at recognized Karnataka institutions.',
    meta: 'Merit & attendance verified from previous marks card',
  },
  {
    number: '02',
    title: 'Family Income Below Rs. 2 Lakh',
    summary: 'Combined annual family income must be strictly under Rs. 2,00,000 as certified by a valid Tahsildar Income Certificate.',
    meta: 'Priority allotted to economically weaker households',
  },
  {
    number: '03',
    title: 'Karnataka State Resident',
    summary: 'Applicant must be a permanent resident of Karnataka studying away from her hometown or village where daily commute is impractical.',
    meta: 'Verified via Aadhar and residential / caste certificate',
  },
];

export const REQUIRED_DOCUMENTS: DocumentItem[] = [
  {
    id: 'aadhar',
    code: '01',
    name: 'Aadhar Card',
    purpose: 'Identity and Karnataka residential address verification of student and parent.',
    issuingAuthority: 'UIDAI (Self-attested copy + original for verification)',
  },
  {
    id: 'income',
    code: '02',
    name: 'Income Certificate',
    purpose: 'Official proof that total annual family income is below Rs. 2,00,000.',
    issuingAuthority: 'Tahsildar / Nadakacheri (Valid RD Number)',
  },
  {
    id: 'caste',
    code: '03',
    name: 'Caste Certificate',
    purpose: 'Category verification under Government of Karnataka hostel allotment norms.',
    issuingAuthority: 'Tahsildar / Revenue Department, Karnataka',
  },
  {
    id: 'marks',
    code: '04',
    name: 'Marks Card',
    purpose: 'Academic merit verification from the latest completed examination (9th, 10th, or PUC).',
    issuingAuthority: 'KSEAB / PU Board / Recognized University',
  },
  {
    id: 'photo',
    code: '05',
    name: 'Passport Photo',
    purpose: 'For hostel identity card, attendance register, and admission dossier.',
    issuingAuthority: '2 recent colour passport-size photographs',
  },
];

export const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Fill Online Form',
    description:
      'Complete the student admission form with your full name, current class (10th, PUC, or Degree), college details, and parent phone number.',
  },
  {
    step: '02',
    title: 'Upload Documents',
    description:
      'Upload clear scans or mobile photos of your Aadhar Card, Income Certificate, Caste Certificate, latest Marks Card, and Passport Photo.',
  },
  {
    step: '03',
    title: 'Visit Hostel for Verification',
    description:
      'Visit the Government Girls Hostel office with your original certificates and acknowledgement slip for Warden verification and room allotment.',
  },
];

export const SPACE_PHOTOS: SpacePhoto[] = [
  {
    id: 'student-rooms',
    category: 'rooms',
    categoryLabel: 'Rooms',
    title: 'Clean Shared Student Bedrooms',
    caption: 'Well-ventilated rooms with individual beds, personal study desks, chairs, and lockable steel wardrobes.',
    imageSrc: '/src/assets/images/hostel_dormitory_room_1796574440465.jpg',
    specs: '2 to 3 Students per Room · Screened Windows · Study Desks',
  },
  {
    id: 'dining-mess',
    category: 'mess',
    categoryLabel: 'Mess',
    title: 'Hygienic Dining Hall & Mess',
    caption: 'Spacious stainless-steel dining facility serving nutritious Karnataka meals three times a day plus evening snacks.',
    imageSrc: '/src/assets/images/hostel_dining_mess_1796574440935.jpg',
    specs: '4 Free Meals Daily · RO Drinking Water · Food Quality Checks',
  },
  {
    id: 'study-library',
    category: 'study',
    categoryLabel: 'Study Room',
    title: 'Quiet Study Hall & Library',
    caption: 'Dedicated reading hall stocked with SSLC, PUC, and Degree reference books, study lamps, and quiet seating.',
    imageSrc: '/src/assets/images/hostel_study_library_1796574441126.jpg',
    specs: 'Textbooks Included · Free Campus Wi-Fi · Evening Study Hours',
  },
  {
    id: 'hostel-campus',
    category: 'campus',
    categoryLabel: 'Campus',
    title: 'Gated Hostel Campus & Courtyard',
    caption: 'Secure, green campus environment in Karnataka supervised 24x7 by female security staff and resident Warden.',
    imageSrc: '/src/assets/images/hero_hostel_campus_1796574441190.jpg',
    specs: 'CCTV Monitored · Biometric Entry · Landscaped Grounds',
  },
];

export const CLASS_OPTIONS = [
  '10th Standard (SSLC)',
  '1st PUC (Arts / Commerce / Science)',
  '2nd PUC (Arts / Commerce / Science)',
  'Degree — 1st Year (BA / BSc / BCom / BCA)',
  'Degree — 2nd Year (BA / BSc / BCom / BCA)',
  'Degree — 3rd Year (BA / BSc / BCom / BCA)',
];

export const KARNATAKA_DISTRICTS = [
  'Bengaluru Urban',
  'Bengaluru Rural',
  'Mysuru',
  'Mangaluru (Dakshina Kannada)',
  'Belagavi',
  'Hubballi-Dharwad',
  'Kalaburagi',
  'Shivamogga',
  'Tumakuru',
  'Ballari',
  'Vijayapura',
  'Udupi',
  'Hassan',
  'Mandya',
  'Davangere',
  'Raichur',
  'Other Karnataka District',
];
