import { useState, type FormEvent } from 'react';
import {
  BedDouble,
  Utensils,
  Wifi,
  ShieldCheck,
  BookOpen,
  Library,
  Flame,
  WashingMachine,
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Building2,
  AlertCircle,
  Check,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { RoomsGallery } from './components/RoomsGallery';
import { ApplicationModal } from './components/ApplicationModal';
import {
  FACILITIES,
  ELIGIBILITY_RULES,
  REQUIRED_DOCUMENTS,
  APPLICATION_STEPS,
  CLASS_OPTIONS,
  type FacilityItem,
} from './data/hostelData';

function FacilityIcon({ name }: { name: FacilityItem['iconName'] }) {
  const iconClass = 'w-6 h-6 text-[#0B3B75]';
  switch (name) {
    case 'bed':
      return <BedDouble className={iconClass} />;
    case 'utensils':
      return <Utensils className={iconClass} />;
    case 'wifi':
      return <Wifi className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
    case 'bookOpen':
      return <BookOpen className={iconClass} />;
    case 'library':
      return <Library className={iconClass} />;
    case 'flame':
      return <Flame className={iconClass} />;
    case 'washingMachine':
      return <WashingMachine className={iconClass} />;
  }
}

export default function App() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Interactive Eligibility Quick-Check state
  const [eligGirlCourse, setEligGirlCourse] = useState<boolean | null>(null);
  const [eligIncome, setEligIncome] = useState<boolean | null>(null);
  const [eligResident, setEligResident] = useState<boolean | null>(null);

  // Interactive Document Readiness Checklist state
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  // Contact Enquiry Form state
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryClass, setEnquiryClass] = useState(CLASS_OPTIONS[0]);
  const [enquiryError, setEnquiryError] = useState('');
  const [enquirySubmittedRef, setEnquirySubmittedRef] = useState('');

  const toggleDocChecked = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedDocsCount = Object.values(checkedDocs).filter(Boolean).length;

  const allEligAnswered =
    eligGirlCourse !== null && eligIncome !== null && eligResident !== null;
  const isEligible =
    eligGirlCourse === true && eligIncome === true && eligResident === true;

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setEnquiryError('');

    if (!enquiryName.trim()) {
      setEnquiryError('Please enter the student or parent name.');
      return;
    }

    const digits = enquiryPhone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setEnquiryError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const refNum = `ENQ-KA-${Math.floor(1000 + Math.random() * 9000)}`;
    setEnquirySubmittedRef(refNum);
    setEnquiryName('');
    setEnquiryPhone('');
    setEnquiryClass(CLASS_OPTIONS[0]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onOpenApply={() => setApplyModalOpen(true)} />

      <main className="flex-1">
        {/* 1. HOME / HERO SECTION */}
        <section id="home" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Official Headline & Primary Action */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-[#0B3B75] tracking-wide mb-3">
                  Government of Karnataka · Student Residential Welfare
                </p>

                <h1 className="text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold text-[#0B3B75] leading-[1.12] tracking-tight text-balance">
                  Government Girls Hostel — Safe, Free & Comfortable Stay for Students
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                  Providing free residential accommodation, nutritious daily meals, 24x7 security, and dedicated study support for poor and meritorious girl students studying in 10th, PUC, and Degree across Karnataka.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(true)}
                    className="min-h-[52px] px-8 py-3.5 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white text-base font-bold inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B75]"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <a
                    href="#eligibility"
                    className="min-h-[52px] px-7 py-3.5 rounded-md bg-white border border-[#0B3B75] text-[#0B3B75] hover:bg-blue-50 text-base font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
                  >
                    Check Eligibility
                  </a>
                </div>
              </div>

              {/* Right Column: Official Campus Photograph */}
              <div className="lg:col-span-6 flex">
                <div className="relative w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-200 aspect-[16/9] lg:aspect-auto lg:min-h-[400px]">
                  {heroImgFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B3B75] to-[#1E40AF] text-white">
                      <Building2 className="w-12 h-12 mb-3 text-orange-300" />
                      <p className="text-xl font-bold">Government Girls Hostel, Karnataka</p>
                      <p className="text-sm text-blue-100 mt-1">
                        Safe, Free Residential Campus for Girl Students
                      </p>
                    </div>
                  ) : (
                    <img
                      src="/src/assets/images/hero_hostel_campus_1796574441190.jpg"
                      alt="Government Girls Hostel Karnataka main building and landscaped campus courtyard"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 sm:p-6">
                    <p className="text-xs sm:text-sm font-medium text-orange-300">
                      Karnataka State Public Hostel Initiative
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      Gated residential campus with 24x7 Lady Warden supervision
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Institutional Summary Strip */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#EA580C]">Hostel & Mess Fees</p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B3B75] font-mono tabular-nums">
                  100% Free
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Zero room rent or daily meal charges
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#EA580C]">Campus Safety</p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B3B75] font-mono tabular-nums">
                  24×7 CCTV
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Female guards & resident Lady Warden
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#EA580C]">Eligible Courses</p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B3B75] tabular-nums">
                  10th · PUC · Degree
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Recognized schools & colleges in Karnataka
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#EA580C]">Annual Income Cap</p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B3B75] font-mono tabular-nums">
                  &lt; ₹2,00,000
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  For poor & meritorious girl students
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT US SECTION */}
        <section id="about" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                  About Us
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
                  Run by the Government of Karnataka for Poor & Meritorious Girl Students
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-prose">
                <p>
                  The Government Girls Hostel, Karnataka is a state-funded residential welfare initiative established to ensure that bright young women from rural and economically weaker families never have to discontinue their education due to travel distance or accommodation costs.
                </p>
                <p>
                  Managed directly under Government of Karnataka welfare standards, the hostel provides a secure, disciplined, and supportive home away from home. Every admitted student receives clean furnished lodging, four nutritious meals daily, library textbooks, and supervised evening study hours completely free of cost.
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-200">
                  <div>
                    <h3 className="text-base font-bold text-[#0B3B75]">Equal Academic Opportunity</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      Seats are allotted purely on merit and family economic need, enabling girls from villages and towns to study in top schools and colleges.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B3B75]">Dedicated Women Administration</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      A full-time Lady Warden, female matrons, and round-the-clock security personnel oversee student health, safety, and academic progress.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FACILITIES SECTION */}
        <section id="facilities" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                Student Amenities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
                Complete Free Facilities for Every Resident Student
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Every student admitted to the hostel receives full access to residential, nutritional, security, and academic facilities at zero charge.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FACILITIES.map((facility) => (
                <div
                  key={facility.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
                      <FacilityIcon name={facility.iconName} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{facility.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-[#0B3B75]">
                    {facility.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ELIGIBILITY SECTION */}
        <section id="eligibility" className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Official Eligibility Rules */}
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                  Admission Criteria
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
                  Who Can Apply for Hostel Admission
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed mb-8">
                  Admissions follow Government of Karnataka welfare department guidelines. All three criteria below must be satisfied:
                </p>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
                  {ELIGIBILITY_RULES.map((rule) => (
                    <div key={rule.number} className="p-6 flex items-start gap-5">
                      <span className="font-mono text-xl font-bold text-[#EA580C] tabular-nums shrink-0 pt-0.5">
                        {rule.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{rule.title}</h3>
                        <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {rule.summary}
                        </p>
                        <p className="mt-2 text-xs font-medium text-slate-500">{rule.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Interactive Quick Eligibility Checker */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#0B3B75]">
                  Quick Eligibility Self-Check
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Answer these three quick questions to confirm if you can apply today.
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 mb-2">
                      1. Are you a girl student enrolled in 10th, PUC, or Degree?
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setEligGirlCourse(true)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligGirlCourse === true
                            ? 'bg-[#0B3B75] border-[#0B3B75] text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setEligGirlCourse(false)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligGirlCourse === false
                            ? 'bg-slate-800 border-slate-800 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800 mb-2">
                      2. Is your annual family income below Rs. 2,00,000?
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setEligIncome(true)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligIncome === true
                            ? 'bg-[#0B3B75] border-[#0B3B75] text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Yes, below ₹2 Lakh
                      </button>
                      <button
                        type="button"
                        onClick={() => setEligIncome(false)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligIncome === false
                            ? 'bg-slate-800 border-slate-800 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        No, ₹2 Lakh+
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800 mb-2">
                      3. Are you a resident of Karnataka?
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setEligResident(true)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligResident === true
                            ? 'bg-[#0B3B75] border-[#0B3B75] text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Yes, Karnataka
                      </button>
                      <button
                        type="button"
                        onClick={() => setEligResident(false)}
                        className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-semibold transition-colors cursor-pointer ${
                          eligResident === false
                            ? 'bg-slate-800 border-slate-800 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Eligibility Result */}
                {allEligAnswered && (
                  <div
                    className={`mt-6 p-4 rounded-md border ${
                      isEligible
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    {isEligible ? (
                      <div>
                        <div className="flex items-center gap-2 font-bold text-[#15803D]">
                          <CheckCircle2 className="w-5 h-5 shrink-0" />
                          <span>You are Eligible to Apply</span>
                        </div>
                        <p className="text-sm mt-1.5 text-slate-700">
                          Keep your 5 required documents ready and submit your online application form now.
                        </p>
                        <button
                          type="button"
                          onClick={() => setApplyModalOpen(true)}
                          className="mt-4 w-full min-h-[46px] px-5 py-2.5 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors cursor-pointer"
                        >
                          Apply Now
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-sm">Not Eligible Under Standard Criteria</p>
                          <p className="text-sm text-slate-700 mt-1">
                            Admission requires Karnataka residency, female student enrollment in 10th/PUC/Degree, and family income below Rs. 2 Lakh. Contact the Hostel Warden for special category enquiries.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 5. DOCUMENTS REQUIRED SECTION */}
        <section id="documents" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                  Verification Checklist
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
                  Documents Required for Admission
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Keep clear digital copies for online upload and bring original certificates during hostel verification. Tap any item to track what you have ready.
                </p>
              </div>
              <p className="text-sm font-semibold text-[#0B3B75] font-mono tabular-nums">
                Ready: {checkedDocsCount} / {REQUIRED_DOCUMENTS.length} Documents
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {REQUIRED_DOCUMENTS.map((doc) => {
                const isChecked = Boolean(checkedDocs[doc.id]);
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => toggleDocChecked(doc.id)}
                    aria-pressed={isChecked}
                    className={`text-left p-5 rounded-lg border transition-colors flex flex-col justify-between cursor-pointer ${
                      isChecked
                        ? 'bg-blue-50/70 border-[#0B3B75]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-sm font-bold text-[#EA580C] tabular-nums">
                          {doc.code}
                        </span>
                        <span
                          className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${
                            isChecked
                              ? 'bg-[#0B3B75] border-[#0B3B75] text-white'
                              : 'border-slate-300 bg-white text-transparent'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{doc.purpose}</p>
                    </div>

                    <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                      {doc.issuingAuthority}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. HOW TO APPLY SECTION */}
        <section id="how-to-apply" className="py-16 sm:py-20 bg-[#0B3B75] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-orange-300 tracking-wide mb-2">
                  Simple 3-Step Admission Process
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  How to Apply for Your Hostel Seat
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setApplyModalOpen(true)}
                className="min-h-[50px] px-7 py-3.5 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white text-base font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>Start Step 1: Fill Online Form</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {APPLICATION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#082d59] border border-blue-800/80 rounded-lg p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-3xl font-extrabold text-orange-400 tabular-nums">
                      Step {item.step}
                    </p>
                    <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ROOMS, MESS & STUDY ROOM PHOTO GALLERY */}
        <RoomsGallery />

        {/* 8. CONTACT & ENQUIRY FORM SECTION */}
        <section id="contact" className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Address & Hostel Warden Contact */}
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                  Contact & Verification Office
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
                  Get in Touch with the Hostel Warden
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Parents and students may call the Warden office directly or submit an enquiry for seat availability and document verification timings.
                </p>

                <div className="mt-8 space-y-6 border-t border-slate-200 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#0B3B75]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Hostel Address</h3>
                      <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                        Government Girls Hostel (Post-Matric & High School),
                        <br />
                        Vidya Nagar Main Road, Near Government College Circle,
                        <br />
                        Bengaluru – 560001, Karnataka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-md bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#EA580C]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Hostel Warden Phone (Smt. Kavitha R.)
                      </h3>
                      <div className="mt-1 space-y-1">
                        <a
                          href="tel:+919448012345"
                          className="block text-base font-bold text-[#0B3B75] hover:underline font-mono tabular-nums"
                        >
                          +91 94480 12345
                        </a>
                        <a
                          href="tel:+918022345678"
                          className="block text-sm font-medium text-slate-600 hover:underline font-mono tabular-nums"
                        >
                          Office Landline: 080-2234-5678
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#0B3B75]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Document Verification Hours
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-slate-600">
                        Monday to Saturday · 9:30 AM – 5:30 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Student Enquiry Form (Name, Phone, Class) */}
              <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-[#0B3B75]">Admission Enquiry Form</h3>
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                  Leave your details below and the Hostel Warden office will call you back regarding seat availability.
                </p>

                {enquirySubmittedRef ? (
                  <div className="mt-6 p-6 rounded-lg bg-emerald-50 border border-emerald-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">
                          Enquiry Received Successfully
                        </h4>
                        <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                          Your enquiry has been logged for callback from the Hostel Warden office. Reference ID:{' '}
                          <span className="font-mono font-bold text-[#0B3B75] tabular-nums">
                            {enquirySubmittedRef}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setEnquirySubmittedRef('')}
                          className="mt-4 min-h-[44px] px-5 py-2 rounded-md bg-[#0B3B75] hover:bg-[#082d59] text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Send Another Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-5">
                    {enquiryError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <span>{enquiryError}</span>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Student / Parent Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full min-h-[48px] px-4 py-3 rounded-md border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number (10 digits)
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        value={enquiryPhone}
                        onChange={(e) => setEnquiryPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. 9845012345"
                        className="w-full min-h-[48px] px-4 py-3 rounded-md border border-slate-300 bg-white text-slate-900 text-base font-mono tabular-nums focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-class"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Class / Course
                      </label>
                      <select
                        id="enquiry-class"
                        value={enquiryClass}
                        onChange={(e) => setEnquiryClass(e.target.value)}
                        className="w-full min-h-[48px] px-4 py-3 rounded-md border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                      >
                        {CLASS_OPTIONS.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[52px] px-6 py-3.5 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white text-base font-bold transition-colors cursor-pointer"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET OFFICIAL FOOTER */}
      <footer className="bg-[#0B3B75] text-white border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-lg font-bold tracking-tight">Government Girls Hostel, Karnataka</p>
            <p className="text-sm text-blue-200 mt-1">
              Free residential stay, food, and study support for poor & meritorious girl students.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-blue-100">
            <a href="#about" className="hover:text-white hover:underline">
              About Us
            </a>
            <a href="#facilities" className="hover:text-white hover:underline">
              Facilities
            </a>
            <a href="#eligibility" className="hover:text-white hover:underline">
              Eligibility
            </a>
            <a href="#documents" className="hover:text-white hover:underline">
              Documents
            </a>
            <a href="#rooms" className="hover:text-white hover:underline">
              Rooms
            </a>
            <a href="#contact" className="hover:text-white hover:underline">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-blue-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-blue-200">
            <p>© 2026 Government Girls Hostel, Karnataka. All admissions are strictly free of charge.</p>
            <p className="font-mono tabular-nums">Warden Helpline: +91 94480 12345</p>
          </div>
        </div>
      </footer>

      {/* Online Admission Application Modal */}
      <ApplicationModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
      />
    </div>
  );
}
