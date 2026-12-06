import { useState, type FormEvent, type ChangeEvent } from 'react';
import { X, Upload, CheckCircle2, FileCheck2, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { CLASS_OPTIONS, KARNATAKA_DISTRICTS, REQUIRED_DOCUMENTS } from '../data/hostelData';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  studentName: string;
  guardianName: string;
  phone: string;
  studentClass: string;
  institutionName: string;
  district: string;
  annualIncome: string;
  isKarnatakaResident: boolean;
}

const INITIAL_FORM: FormState = {
  studentName: '',
  guardianName: '',
  phone: '',
  studentClass: CLASS_OPTIONS[0],
  institutionName: '',
  district: KARNATAKA_DISTRICTS[0],
  annualIncome: '',
  isKarnatakaResident: true,
};

export function ApplicationModal({ isOpen, onClose }: ApplicationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, string>>({});
  const [physicalCopyMode, setPhysicalCopyMode] = useState(false);
  const [error, setError] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');

  if (!isOpen) return null;

  const handleStep1Next = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.studentName.trim() || !form.guardianName.trim()) {
      setError('Please enter both student full name and parent or guardian name.');
      return;
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!form.institutionName.trim()) {
      setError('Please enter your school or college name.');
      return;
    }

    const incomeNum = Number(form.annualIncome);
    if (!form.annualIncome || Number.isNaN(incomeNum) || incomeNum < 0) {
      setError('Please enter your annual family income in Rupees.');
      return;
    }

    if (incomeNum >= 200000) {
      setError('Annual family income must be below Rs. 2,00,000 to qualify for free government hostel admission.');
      return;
    }

    if (!form.isKarnatakaResident) {
      setError('Applicant must be a permanent resident of Karnataka to apply.');
      return;
    }

    setStep(2);
  };

  const handleFileChange = (docId: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFiles((prev) => ({
        ...prev,
        [docId]: `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`,
      }));
      setError('');
    }
  };

  const handleSubmitApplication = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const uploadedCount = Object.keys(uploadedFiles).length;
    if (!physicalCopyMode && uploadedCount < REQUIRED_DOCUMENTS.length) {
      setError(
        `Please upload all ${REQUIRED_DOCUMENTS.length} required documents, or check the option below to submit originals directly during hostel verification.`
      );
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReferenceId(`GGHK-2026-${randomCode}`);
    setStep(3);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setForm(INITIAL_FORM);
    setUploadedFiles({});
    setPhysicalCopyMode(false);
    setError('');
    setReferenceId('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="bg-white rounded-lg border border-slate-200 max-w-2xl w-full my-auto shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0B3B75] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-200">
              Government of Karnataka · Online Admission Portal
            </p>
            <h2 id="application-modal-title" className="text-lg sm:text-xl font-bold">
              Hostel Admission Application
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close application form"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Step Indicator Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 sm:px-6 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-medium">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#0B3B75] font-semibold' : 'text-slate-400'}`}>
            <span className="font-mono tabular-nums">01.</span>
            <span>Fill Form</span>
          </div>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#0B3B75] font-semibold' : 'text-slate-400'}`}>
            <span className="font-mono tabular-nums">02.</span>
            <span>Upload Documents</span>
          </div>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <div className={`flex items-center gap-2 ${step === 3 ? 'text-[#15803D] font-semibold' : 'text-slate-400'}`}>
            <span className="font-mono tabular-nums">03.</span>
            <span>Hostel Verification</span>
          </div>
        </div>

        <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleStep1Next} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-student-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Student Full Name
                  </label>
                  <input
                    id="app-student-name"
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder="As per Aadhar / Marks Card"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  />
                </div>

                <div>
                  <label htmlFor="app-guardian-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Parent / Guardian Name
                  </label>
                  <input
                    id="app-guardian-name"
                    type="text"
                    required
                    value={form.guardianName}
                    onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                    placeholder="Father or Mother full name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Mobile Number (10 digits)
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                    placeholder="98XXXXXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-sm font-mono tabular-nums focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  />
                </div>

                <div>
                  <label htmlFor="app-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Studying Class / Course
                  </label>
                  <select
                    id="app-class"
                    value={form.studentClass}
                    onChange={(e) => setForm({ ...form, studentClass: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  >
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-institution" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    School / College Name
                  </label>
                  <input
                    id="app-institution"
                    type="text"
                    required
                    value={form.institutionName}
                    onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
                    placeholder="e.g. Govt PU College, Mysuru"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  />
                </div>

                <div>
                  <label htmlFor="app-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Home District (Karnataka)
                  </label>
                  <select
                    id="app-district"
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                  >
                    {KARNATAKA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="app-income" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Annual Family Income (in Rs., must be below 2,00,000)
                </label>
                <input
                  id="app-income"
                  type="number"
                  min={0}
                  max={5000000}
                  required
                  value={form.annualIncome}
                  onChange={(e) => setForm({ ...form, annualIncome: e.target.value })}
                  placeholder="e.g. 95000"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 text-slate-900 text-sm font-mono tabular-nums focus:outline-none focus:border-[#0B3B75] focus:ring-2 focus:ring-[#0B3B75]/20"
                />
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-md bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isKarnatakaResident}
                  onChange={(e) => setForm({ ...form, isKarnatakaResident: e.target.checked })}
                  className="mt-0.5 w-4 h-4 accent-[#0B3B75] rounded"
                />
                <span className="text-sm text-slate-700">
                  I confirm that the student is a female resident of Karnataka and all details entered match official government records.
                </span>
              </label>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Documents</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <p className="text-sm text-slate-600">
                Upload clear photo or PDF scans of the 5 mandatory documents listed below.
              </p>

              <div className="space-y-3">
                {REQUIRED_DOCUMENTS.map((doc) => {
                  const uploadedName = uploadedFiles[doc.id];
                  return (
                    <div
                      key={doc.id}
                      className="p-3.5 rounded-md border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {doc.code}. {doc.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{doc.issuingAuthority}</p>
                        {uploadedName && (
                          <p className="text-xs font-medium text-[#15803D] mt-1 inline-flex items-center gap-1">
                            <FileCheck2 className="w-3.5 h-3.5" />
                            <span>Attached: {uploadedName}</span>
                          </p>
                        )}
                      </div>

                      <label className="min-h-[40px] px-4 py-2 rounded-md border border-[#0B3B75] text-[#0B3B75] hover:bg-blue-50 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadedName ? 'Replace File' : 'Choose File'}</span>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(doc.id, e)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  );
                })}
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-md bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={physicalCopyMode}
                  onChange={(e) => {
                    setPhysicalCopyMode(e.target.checked);
                    setError('');
                  }}
                  className="mt-0.5 w-4 h-4 accent-[#0B3B75] rounded"
                />
                <span className="text-sm text-slate-700">
                  Submit application now and bring any remaining physical photocopies directly to the Hostel Warden for verification.
                </span>
              </label>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep(1);
                  }}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="p-4 rounded-md bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Online Application Submitted Successfully
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    Please note your Application Reference Number and visit the hostel office with original certificates to complete Step 3 verification.
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-md divide-y divide-slate-200 text-sm">
                <div className="px-4 py-3 flex items-center justify-between bg-slate-50">
                  <span className="font-medium text-slate-600">Application Reference ID</span>
                  <span className="font-mono font-bold text-[#0B3B75] tabular-nums">{referenceId}</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-slate-600">Student Name</span>
                  <span className="font-semibold text-slate-900">{form.studentName}</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-slate-600">Class / Course</span>
                  <span className="font-semibold text-slate-900">{form.studentClass}</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-slate-600">District</span>
                  <span className="font-semibold text-slate-900">{form.district}</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-slate-600">Documents Attached Online</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {Object.keys(uploadedFiles).length} / {REQUIRED_DOCUMENTS.length}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-md bg-blue-50 border border-blue-200 text-sm text-slate-800">
                <p className="font-semibold text-[#0B3B75] mb-1">
                  Next Step: Visit Hostel for Verification
                </p>
                <p>
                  Bring original Aadhar Card, Income Certificate, Caste Certificate, Marks Card, and 2 Passport Photos to the Warden Office (Monday – Saturday, 9:30 AM to 5:30 PM).
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0B3B75] hover:bg-[#082d59] rounded-md transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
