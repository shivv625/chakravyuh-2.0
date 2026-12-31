'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SITE_CONFIG } from '@/content/site';
import { RibbonButton } from '@/components/common/RibbonButton';
import {
  formatInr,
  getRegistrationFeeBreakdown,
  isValidEmail,
  isValidGithub,
  isValidPhone,
  MemberInput,
  RegistrationPayload,
  ConfirmedRegistration,
} from '@/lib/registration';
import {
  X,
  CheckCircle2,
  Trophy,
  Shield,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Copy,
  Check,
  Mail,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  confirmedData?: ConfirmedRegistration | null;
  initialProblemStatementId?: string;
}

const createEmptyMember = (): MemberInput => ({
  name: '',
  phone: '',
  email: '',
  rollNo: '',
  collegeName: '',
});

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  confirmedData,
  initialProblemStatementId,
}) => {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const { baseFeeInr, gstInr, upfrontFeeInr, totalInr } = getRegistrationFeeBreakdown();

  const [form, setForm] = useState<RegistrationPayload>({
    // Step 1: Team Name, College Name, PS Dropdown, Team Size
    teamName: '',
    collegeName: '',
    problemStatementId: SITE_CONFIG.PROBLEM_STATEMENTS[0]?.id || 'ps-01',
    teamSize: 3,

    // Step 2: Team Leader Details
    leader: {
      name: '',
      phone: '',
      email: '',
      rollNo: '',
      github: '',
    },

    // Step 3: Mentioned Number of Members (teamSize - 1)
    members: [createEmptyMember(), createEmptyMember()],

    // Step 4: Consent
    consent: false,
  });

  // Jump automatically to Step 6 confirmation view if returning from payment, or apply locked PS on open
  useEffect(() => {
    if (!isOpen) {
      setIsRedirecting(false);
      return;
    }
    if (confirmedData) {
      setStep(6);
      try {
        confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#F2B84B', '#D9961F', '#E8761E', '#3A1D0E'],
        });
      } catch {
        // Ignore if unavailable
      }
    } else {
      if (
        initialProblemStatementId &&
        SITE_CONFIG.PROBLEM_STATEMENTS.some((ps) => ps.id === initialProblemStatementId)
      ) {
        setForm((prev) => ({
          ...prev,
          problemStatementId: initialProblemStatementId,
        }));
        setStep(1);
      } else {
        setStep((prev) => (prev === 6 ? 1 : prev));
      }
    }
  }, [isOpen, confirmedData, initialProblemStatementId]);

  // Synchronize additional member slots (teamSize - 1) whenever teamSize changes
  const handleTeamSizeChange = (size: 3 | 4 | 5) => {
    const neededAdditional = size - 1;
    setForm((prev) => {
      const nextMembers = [...prev.members];
      while (nextMembers.length < neededAdditional) {
        nextMembers.push(createEmptyMember());
      }
      return {
        ...prev,
        teamSize: size,
        members: nextMembers.slice(0, neededAdditional),
      };
    });
  };

  if (!isOpen) return null;

  // Validate individual field
  const validateField = (key: string, value: string): string => {
    const v = value.trim();
    if (!v) return 'Enter valid input';
    if (key.endsWith('email') || key === 'leader.email') {
      return isValidEmail(v) ? '' : 'Enter valid input';
    }
    if (key.endsWith('phone') || key === 'leader.phone') {
      return isValidPhone(v) ? '' : 'Enter valid input';
    }
    if (key === 'leader.github') {
      return isValidGithub(v) ? '' : 'Enter valid input';
    }
    if (v.length < 2) return 'Enter valid input';
    return '';
  };

  const handleFieldBlur = (key: string, value: string) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[key] = err;
      else delete next[key];
      return next;
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};

    if (targetStep === 1) {
      if (form.teamName.trim().length < 2) newErrors['teamName'] = 'Enter valid input';
      if (form.collegeName.trim().length < 2) newErrors['collegeName'] = 'Enter valid input';
      if (!form.problemStatementId) newErrors['problemStatementId'] = 'Enter valid input';
      newTouched['teamName'] = true;
      newTouched['collegeName'] = true;
      newTouched['problemStatementId'] = true;
    }

    if (targetStep === 2) {
      if (form.leader.name.trim().length < 2) newErrors['leader.name'] = 'Enter valid input';
      if (!isValidPhone(form.leader.phone)) newErrors['leader.phone'] = 'Enter valid input';
      if (!isValidEmail(form.leader.email)) newErrors['leader.email'] = 'Enter valid input';
      if (form.leader.rollNo.trim().length < 2) newErrors['leader.rollNo'] = 'Enter valid input';
      if (!isValidGithub(form.leader.github)) newErrors['leader.github'] = 'Enter valid input';
      ['leader.name', 'leader.phone', 'leader.email', 'leader.rollNo', 'leader.github'].forEach(
        (k) => {
          newTouched[k] = true;
        }
      );
    }

    if (targetStep === 3) {
      form.members.forEach((m, idx) => {
        if (m.name.trim().length < 2) newErrors[`members.${idx}.name`] = 'Enter valid input';
        if (!isValidPhone(m.phone)) newErrors[`members.${idx}.phone`] = 'Enter valid input';
        if (!isValidEmail(m.email)) newErrors[`members.${idx}.email`] = 'Enter valid input';
        if (m.rollNo.trim().length < 2) newErrors[`members.${idx}.rollNo`] = 'Enter valid input';
        if ((m.collegeName || '').trim().length < 2)
          newErrors[`members.${idx}.collegeName`] = 'Enter valid input';
        newTouched[`members.${idx}.name`] = true;
        newTouched[`members.${idx}.phone`] = true;
        newTouched[`members.${idx}.email`] = true;
        newTouched[`members.${idx}.rollNo`] = true;
        newTouched[`members.${idx}.collegeName`] = true;
      });
    }

    if (targetStep === 4) {
      if (!form.consent) newErrors['consent'] = 'Enter valid input';
      newTouched['consent'] = true;
    }

    setTouched((prev) => ({ ...prev, ...newTouched }));
    setErrors((prev) => ({ ...prev, ...newErrors }));

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleRedirectToRazorpay = () => {
    setIsRedirecting(true);
    try {
      sessionStorage.setItem(
        'chakravyuh_pending_registration',
        JSON.stringify({
          registration: form,
          returnPath: window.location.pathname || '/',
        })
      );
    } catch (err) {
      console.error('Failed to persist pending registration:', err);
    }
    router.push('/payment');
  };

  const handleCopyTeamId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const selectedPS = SITE_CONFIG.PROBLEM_STATEMENTS.find(
    (p) => p.id === (confirmedData?.registration.problemStatementId || form.problemStatementId)
  );

  const stepTitles: Record<number, string> = {
    1: 'Step 1 of 5 · Squad & Problem Statement',
    2: 'Step 2 of 5 · Team Leader Details',
    3: `Step 3 of 5 · Squad Members (${form.teamSize - 1} Warriors)`,
    4: 'Step 4 of 5 · Team Details Confirmation',
    5: 'Step 5 of 5 · Register Now & Reserve Pay',
    6: 'Gate Pass & Team ID Consecrated',
  };

  const renderFieldError = (key: string) => {
    if (!touched[key] || !errors[key]) return null;
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 mt-0.5">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{errors[key]}</span>
      </span>
    );
  };

  const inputClass = (key: string) =>
    `w-full min-w-0 max-w-full bg-light-surface-container-lowest border-0 border-b-2 px-3 py-2.5 sm:py-2 rounded-t-md font-body text-base sm:text-body-md text-navy-ink focus:ring-0 transition-colors ${
      touched[key] && errors[key]
        ? 'border-red-600 focus:border-red-700 bg-red-50/40'
        : 'border-gold-rich focus:border-saffron'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2.5 sm:p-4 bg-dark-chocolate/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-cream-parchment border-2 sm:border-4 border-gold-rich rounded-2xl sm:rounded-xl shadow-2xl p-4 sm:p-8 my-2 sm:my-8 text-navy-ink max-h-[94dvh] sm:max-h-[92vh] overflow-y-auto overflow-x-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-9 h-9 rounded-full border border-bronze-brown bg-cream-parchment/95 flex items-center justify-center text-bronze-brown hover:bg-light-surface-container transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col gap-1 border-b border-gold-rich/60 pb-3 sm:pb-4 mb-4 sm:mb-5 pr-11 sm:pr-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-saffron shrink-0" />
            <span className="font-label text-[11px] sm:text-label-sm uppercase text-bronze-brown tracking-wider font-bold">
              Chakravyuh 2.0 · Squad Enrolment
            </span>
          </div>
          <h3
            id="registration-modal-title"
            className="font-headline text-lg sm:text-headline-md text-bronze-brown font-bold leading-snug"
          >
            {stepTitles[step]}
          </h3>
        </div>

        {/* Step Progress Pills (Steps 1 - 5) */}
        {step < 6 && (
          <div className="flex items-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  s <= step ? 'bg-gold-rich' : 'bg-light-surface-container'
                }`}
              />
            ))}
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 1: Team Name, College Name, PS Dropdown, Team Size (3-5)  */}
        {/* ============================================================== */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                Team Name *
              </span>
              <input
                type="text"
                value={form.teamName}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm({ ...form, teamName: val });
                  if (touched['teamName']) handleFieldBlur('teamName', val);
                }}
                onBlur={(e) => handleFieldBlur('teamName', e.target.value)}
                placeholder="e.g. Gandiva Warriors"
                className={inputClass('teamName')}
              />
              {renderFieldError('teamName')}
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                Leader / Team College Name *
              </span>
              <input
                type="text"
                value={form.collegeName}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm({ ...form, collegeName: val });
                  if (touched['collegeName']) handleFieldBlur('collegeName', val);
                }}
                onBlur={(e) => handleFieldBlur('collegeName', e.target.value)}
                placeholder="e.g. GITA Autonomous College, Bhubaneswar"
                className={inputClass('collegeName')}
              />
              {renderFieldError('collegeName')}
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                Problem Statement (PS) *
              </span>
              <select
                value={form.problemStatementId}
                onChange={(e) =>
                  setForm({ ...form, problemStatementId: e.target.value })
                }
                className={`${inputClass('problemStatementId')} truncate pr-7`}
              >
                {SITE_CONFIG.PROBLEM_STATEMENTS.map((ps) => (
                  <option key={ps.id} value={ps.id}>
                    {ps.code} ({ps.astraCode}) — {ps.heading}
                  </option>
                ))}
              </select>
              {renderFieldError('problemStatementId')}
            </label>

            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                Team Size (3, 4 or 5 Members) *
              </span>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {([3, 4, 5] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleTeamSizeChange(size)}
                    className={`py-2.5 px-1.5 sm:px-3 rounded-lg font-label text-xs sm:text-label-sm uppercase font-bold transition-all border ${
                      form.teamSize === size
                        ? 'bg-dark-chocolate text-gold-highlight border-gold-highlight shadow-md'
                        : 'bg-light-surface-container-lowest text-bronze-brown border-gold-rich hover:bg-light-surface-container'
                    }`}
                  >
                    {size} Members
                  </button>
                ))}
              </div>
              <span className="font-body text-xs text-navy-ink/75 italic">
                1 Team Leader + {form.teamSize - 1} Squad Members ({form.teamSize} total)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end pt-4 border-t border-gold-rich/40">
              <RibbonButton
                type="button"
                onClick={handleNext}
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Next: Team Leader
              </RibbonButton>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 2: Team Leader Details                                    */}
        {/* ============================================================== */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                  Leader Full Name *
                </span>
                <input
                  type="text"
                  value={form.leader.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, leader: { ...form.leader, name: val } });
                    if (touched['leader.name']) handleFieldBlur('leader.name', val);
                  }}
                  onBlur={(e) => handleFieldBlur('leader.name', e.target.value)}
                  placeholder="e.g. Arjuna Senapati"
                  className={inputClass('leader.name')}
                />
                {renderFieldError('leader.name')}
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                  Leader Phone No. (10 Digits) *
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={form.leader.phone}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, leader: { ...form.leader, phone: val } });
                    if (touched['leader.phone']) handleFieldBlur('leader.phone', val);
                  }}
                  onBlur={(e) => handleFieldBlur('leader.phone', e.target.value)}
                  placeholder="9876543210"
                  className={inputClass('leader.phone')}
                />
                {renderFieldError('leader.phone')}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                  Leader Email ID *
                </span>
                <input
                  type="email"
                  value={form.leader.email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, leader: { ...form.leader, email: val } });
                    if (touched['leader.email']) handleFieldBlur('leader.email', val);
                  }}
                  onBlur={(e) => handleFieldBlur('leader.email', e.target.value)}
                  placeholder="leader@college.edu.in"
                  className={inputClass('leader.email')}
                />
                {renderFieldError('leader.email')}
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                  Leader Roll No. / Registration No. *
                </span>
                <input
                  type="text"
                  value={form.leader.rollNo}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, leader: { ...form.leader, rollNo: val } });
                    if (touched['leader.rollNo']) handleFieldBlur('leader.rollNo', val);
                  }}
                  onBlur={(e) => handleFieldBlur('leader.rollNo', e.target.value)}
                  placeholder="e.g. 230110940"
                  className={inputClass('leader.rollNo')}
                />
                {renderFieldError('leader.rollNo')}
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-bronze-brown font-bold">
                Leader GitHub Profile URL *
              </span>
              <input
                type="url"
                value={form.leader.github}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm({ ...form, leader: { ...form.leader, github: val } });
                  if (touched['leader.github']) handleFieldBlur('leader.github', val);
                }}
                onBlur={(e) => handleFieldBlur('leader.github', e.target.value)}
                placeholder="https://github.com/username"
                className={inputClass('leader.github')}
              />
              {renderFieldError('leader.github')}
            </label>

            <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-2.5 sm:gap-4 pt-4 border-t border-gold-rich/40">
              <RibbonButton
                type="button"
                onClick={handleBack}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </RibbonButton>
              <RibbonButton
                type="button"
                onClick={handleNext}
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Next: Squad Members
              </RibbonButton>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 3: Remaining Squad Members Details (teamSize - 1)         */}
        {/* ============================================================== */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-sm text-navy-ink font-medium">
              Enter details for the remaining <strong>{form.teamSize - 1}</strong> squad members (Member 2 through Member {form.teamSize}):
            </p>

            <div className="flex flex-col gap-4">
              {form.members.map((member, idx) => {
                const memberNumber = idx + 2;
                const nameKey = `members.${idx}.name`;
                const phoneKey = `members.${idx}.phone`;
                const emailKey = `members.${idx}.email`;
                const rollKey = `members.${idx}.rollNo`;
                const collegeKey = `members.${idx}.collegeName`;

                return (
                  <div
                    key={memberNumber}
                    className="bg-light-surface-container-lowest border border-gold-rich/70 rounded-xl p-3.5 sm:p-4 flex flex-col gap-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between border-b border-gold-rich/30 pb-1.5">
                      <span className="font-headline text-sm font-bold text-dark-chocolate uppercase">
                        Member {memberNumber}
                      </span>
                      <span className="font-mono text-[11px] text-bronze-brown font-bold">
                        Required
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                          Name *
                        </span>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            const next = [...form.members];
                            next[idx] = { ...next[idx], name: val };
                            setForm({ ...form, members: next });
                            if (touched[nameKey]) handleFieldBlur(nameKey, val);
                          }}
                          onBlur={(e) => handleFieldBlur(nameKey, e.target.value)}
                          placeholder={`Member ${memberNumber} Full Name`}
                          className={inputClass(nameKey)}
                        />
                        {renderFieldError(nameKey)}
                      </label>

                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                          Phone No. (10 Digits) *
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={member.phone}
                          onChange={(e) => {
                            const val = e.target.value;
                            const next = [...form.members];
                            next[idx] = { ...next[idx], phone: val };
                            setForm({ ...form, members: next });
                            if (touched[phoneKey]) handleFieldBlur(phoneKey, val);
                          }}
                          onBlur={(e) => handleFieldBlur(phoneKey, e.target.value)}
                          placeholder="9876543210"
                          className={inputClass(phoneKey)}
                        />
                        {renderFieldError(phoneKey)}
                      </label>

                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                          Email ID *
                        </span>
                        <input
                          type="email"
                          value={member.email}
                          onChange={(e) => {
                            const val = e.target.value;
                            const next = [...form.members];
                            next[idx] = { ...next[idx], email: val };
                            setForm({ ...form, members: next });
                            if (touched[emailKey]) handleFieldBlur(emailKey, val);
                          }}
                          onBlur={(e) => handleFieldBlur(emailKey, e.target.value)}
                          placeholder={`member${memberNumber}@college.edu.in`}
                          className={inputClass(emailKey)}
                        />
                        {renderFieldError(emailKey)}
                      </label>

                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                          Roll No. / Registration No. *
                        </span>
                        <input
                          type="text"
                          value={member.rollNo}
                          onChange={(e) => {
                            const val = e.target.value;
                            const next = [...form.members];
                            next[idx] = { ...next[idx], rollNo: val };
                            setForm({ ...form, members: next });
                            if (touched[rollKey]) handleFieldBlur(rollKey, val);
                          }}
                          onBlur={(e) => handleFieldBlur(rollKey, e.target.value)}
                          placeholder="e.g. 230110941"
                          className={inputClass(rollKey)}
                        />
                        {renderFieldError(rollKey)}
                      </label>

                      <label className="flex flex-col gap-1 sm:col-span-2">
                        <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                          College Name *
                        </span>
                        <input
                          type="text"
                          value={member.collegeName}
                          onChange={(e) => {
                            const val = e.target.value;
                            const next = [...form.members];
                            next[idx] = { ...next[idx], collegeName: val };
                            setForm({ ...form, members: next });
                            if (touched[collegeKey]) handleFieldBlur(collegeKey, val);
                          }}
                          onBlur={(e) => handleFieldBlur(collegeKey, e.target.value)}
                          placeholder="e.g. GITA Autonomous College, Bhubaneswar"
                          className={inputClass(collegeKey)}
                        />
                        {renderFieldError(collegeKey)}
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-2.5 sm:gap-4 pt-4 border-t border-gold-rich/40">
              <RibbonButton
                type="button"
                onClick={handleBack}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </RibbonButton>
              <RibbonButton
                type="button"
                onClick={handleNext}
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Next: Confirm Details
              </RibbonButton>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 4: Team Details Confirmation Page                         */}
        {/* ============================================================== */}
        {step === 4 && (
          <div className="flex flex-col gap-4">
            {/* Team Overview */}
            <div className="bg-light-surface-container-lowest border-2 border-gold-rich rounded-xl p-4 flex flex-col gap-2 text-sm shadow-xs">
              <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gold-rich/40 pb-2">
                <span className="font-display text-base font-black text-dark-chocolate">
                  {form.teamName}
                </span>
                <span className="px-2.5 py-0.5 bg-dark-chocolate text-gold-highlight rounded-full font-label text-xs font-bold uppercase">
                  {selectedPS?.code} · {form.teamSize} Warriors
                </span>
              </div>
              <p>
                <strong className="text-bronze-brown">College:</strong> {form.collegeName}
              </p>
              <p>
                <strong className="text-bronze-brown">Problem Statement:</strong>{' '}
                {selectedPS?.spotlightHeading || selectedPS?.heading}
              </p>
            </div>

            {/* Leader Summary */}
            <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs uppercase text-saffron font-black tracking-wider">
                Team Leader
              </span>
              <p className="font-bold text-dark-chocolate">{form.leader.name}</p>
              <p className="text-navy-ink">
                Phone: {form.leader.phone} · Roll No. / Registration No.: {form.leader.rollNo}
              </p>
              <p className="text-navy-ink break-words">College: {form.collegeName}</p>
              <p className="text-navy-ink break-all">Email: {form.leader.email}</p>
              <p className="text-navy-ink break-all">GitHub: {form.leader.github}</p>
            </div>

            {/* Members Summary */}
            <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-3.5 sm:p-4 flex flex-col gap-2 text-xs sm:text-sm min-w-0">
              <span className="font-label text-xs uppercase text-bronze-brown font-black tracking-wider">
                Squad Members ({form.members.length})
              </span>
              {form.members.map((m, idx) => (
                <div
                  key={idx}
                  className="border-t border-gold-rich/25 pt-2 first:border-t-0 first:pt-0 flex flex-col gap-0.5 min-w-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 min-w-0">
                    <div>
                      <strong className="text-dark-chocolate">
                        Member {idx + 2}: {m.name}
                      </strong>{' '}
                      <span className="text-bronze-brown">(Roll No. / Reg. No.: {m.rollNo})</span>
                    </div>
                    <div className="text-navy-ink/85 text-xs break-all">
                      {m.phone} · {m.email}
                    </div>
                  </div>
                  <div className="text-navy-ink/80 text-xs break-words">
                    College: {m.collegeName}
                  </div>
                </div>
              ))}
            </div>

            {/* Consent Checkbox */}
            <div className="flex flex-col gap-1 pt-1">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setForm({ ...form, consent: checked });
                    setTouched((prev) => ({ ...prev, consent: true }));
                    setErrors((prev) => {
                      const next = { ...prev };
                      if (!checked) next['consent'] = 'Enter valid input';
                      else delete next['consent'];
                      return next;
                    });
                  }}
                  className="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 shrink-0 text-saffron border-gold-rich rounded focus:ring-gold-rich"
                />
                <span className="font-body text-sm text-navy-ink">
                  We confirm that all team details above are accurate and agree to abide by the Niyam of Chakravyuh 2.0.
                </span>
              </label>
              {renderFieldError('consent')}
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-2.5 sm:gap-4 pt-4 border-t border-gold-rich/60">
              <RibbonButton
                type="button"
                onClick={handleBack}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back &amp; Edit
              </RibbonButton>
              <RibbonButton
                type="button"
                onClick={handleNext}
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Next: Payment Segment
              </RibbonButton>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 5: Register Now & Redirect to Razorpay Payment Page       */}
        {/* ============================================================== */}
        {step === 5 && (
          <div className="flex flex-col gap-4 sm:gap-5">
            <div className="bg-dark-chocolate text-cream-parchment border-2 border-gold-highlight rounded-xl p-4 sm:p-5 flex flex-col gap-3 shadow-lg min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-rich/40 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <CreditCard className="w-5 h-5 text-gold-highlight shrink-0" />
                  <span className="font-headline text-sm sm:text-base font-bold uppercase text-gold-highlight">
                    Razorpay Registration Checkout
                  </span>
                  <span className="px-2 py-0.5 border border-gold-highlight/50 text-gold-highlight font-label text-[10px] font-bold uppercase tracking-[0.16em]">
                    New Year 50% Off
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-sm text-cream-parchment/60 line-through">
                    ₹499
                  </span>
                  <span className="font-headline text-xl font-black text-gold-highlight">
                    ₹{formatInr(totalInr)}
                  </span>
                </div>
              </div>

              <div className="text-xs sm:text-sm flex flex-col gap-1.5 text-cream-parchment/90 break-words">
                <p>
                  <strong className="text-gold-highlight">Team:</strong> {form.teamName} ({form.teamSize} Members)
                </p>
                <p>
                  <strong className="text-gold-highlight">Problem Statement:</strong> {selectedPS?.code} — {selectedPS?.heading}
                </p>
                <p className="break-all">
                  <strong className="text-gold-highlight">Leader Email (SMTP Receipt):</strong> {form.leader.email}
                </p>
                <div className="mt-1 pt-2 border-t border-gold-rich/30 flex flex-col gap-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-cream-parchment/80">Registration Fee (50% New Year Off):</span>
                    <span className="font-bold">
                      <span className="line-through text-cream-parchment/50 mr-1.5">₹499</span>
                      ₹{formatInr(baseFeeInr)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream-parchment/80">GST (50% Off):</span>
                    <span className="font-bold">₹{formatInr(gstInr)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream-parchment/80">Upfront Fees (50% Off):</span>
                    <span className="font-bold">₹{formatInr(upfrontFeeInr)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gold-highlight font-black pt-1 border-t border-gold-rich/25">
                    <span>Total on Razorpay:</span>
                    <span>₹{formatInr(totalInr)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-bronze-brown/40 border border-gold-rich/40 rounded-lg p-3 text-xs text-cream-parchment/85">
                <strong>New Year 50% Offer Applied:</strong> Base fee reduced from <span className="line-through">₹499</span> to ₹250 (₹{formatInr(baseFeeInr)} + ₹{formatInr(gstInr)} GST + ₹{formatInr(upfrontFeeInr)} Upfront = <strong>₹{formatInr(totalInr)}</strong>). After Razorpay confirmation, you will receive your unique <strong>Team ID</strong> and confirmation emails.
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-2.5 sm:gap-4 pt-3 border-t border-gold-rich/60">
              <RibbonButton
                type="button"
                onClick={handleBack}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </RibbonButton>
              <RibbonButton
                type="button"
                onClick={handleRedirectToRazorpay}
                disabled={isRedirecting}
                variant="saffron"
                size="lg"
                className="w-full sm:w-auto !whitespace-normal"
                icon={<Shield className="w-5 h-5" />}
              >
                {isRedirecting ? (
                  'Redirecting to Razorpay...'
                ) : (
                  <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                    <span className="line-through opacity-60 text-xs font-normal">₹499</span>
                    <span className="font-label text-[11px] font-black tracking-[0.16em] text-dark-chocolate bg-gold-highlight/90 px-2 py-0.5">
                      50% OFF
                    </span>
                    <span className="font-black">₹250</span>
                    <span className="text-[11px] font-bold opacity-85">
                      (Pay ₹{formatInr(totalInr)})
                    </span>
                  </span>
                )}
              </RibbonButton>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* STEP 6: Post-Payment Landing Confirmation & Unique Team ID     */}
        {/* ============================================================== */}
        {step === 6 && confirmedData && (
          <div className="flex flex-col items-center text-center gap-4 py-1 animate-fade-in">
            {/* Victory Emblem + Confirmation Header */}
            <div className="relative flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full border-4 border-gold-highlight bg-gradient-to-b from-[#3A1D0E] to-[#1D0B03] flex items-center justify-center text-gold-highlight shadow-[0_0_28px_rgba(242,184,75,0.4)]">
                <Trophy className="w-8 h-8" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-emerald-900 text-emerald-100 border border-emerald-400/70 rounded-full font-label text-[11px] uppercase tracking-widest font-bold shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                Payment &amp; Registration Confirmed
              </span>
              <h4 className="font-display text-xl sm:text-2xl text-dark-chocolate font-black leading-snug">
                Welcome to Chakravyuh 2.0, {confirmedData.registration.teamName}!
              </h4>
              <p className="font-body text-xs sm:text-sm text-bronze-brown max-w-md">
                Your squad&apos;s official Gate Pass is issued below. Personalized confirmation emails with your team code and brochure have been dispatched to all participants.
              </p>
            </div>

            {/* Royal Gate Pass Plaque */}
            <div className="w-full rounded-2xl bg-gradient-to-br from-[#2B1307] via-[#1C0B04] to-[#2B1307] border-2 border-gold-highlight p-5 shadow-2xl text-cream-parchment relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gold-rich/35 pb-4">
                <div className="text-center sm:text-left">
                  <span className="font-label text-[10px] uppercase text-gold-highlight/90 tracking-[0.2em] block font-bold">
                    Official Unique Team Code
                  </span>
                  <div className="flex items-center justify-center sm:justify-start gap-2.5 mt-1">
                    <span className="font-mono text-2xl sm:text-3xl text-gold-highlight tracking-[0.18em] tabular-nums font-black">
                      {confirmedData.teamId}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyTeamId(confirmedData.teamId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-bronze-brown/80 hover:bg-bronze-brown text-gold-highlight border border-gold-rich/70 text-xs font-bold transition-colors"
                      title="Copy Unique Team ID"
                    >
                      {copiedId ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-black/35 border border-gold-rich/40 rounded-xl px-4 py-2.5 text-center sm:text-right">
                  <span className="font-label text-[10px] uppercase tracking-wider text-cream-parchment/75 block">
                    Verified Payment
                  </span>
                  <span className="font-headline text-lg font-black text-gold-highlight block">
                    ₹{formatInr(confirmedData.amountInr)} Paid
                  </span>
                  <span className="font-mono text-[10px] text-cream-parchment/70 block truncate max-w-[190px]">
                    {confirmedData.paymentId}
                  </span>
                </div>
              </div>

              {/* Squad Summary Grid inside Gate Pass */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3.5 text-left text-xs">
                <div className="bg-black/25 border border-gold-rich/25 rounded-lg px-3 py-2">
                  <span className="text-[10px] uppercase tracking-wider text-gold-highlight/80 font-bold block">
                    Problem Statement
                  </span>
                  <span className="font-semibold text-cream-parchment">
                    {selectedPS?.code} — {selectedPS?.spotlightHeading || selectedPS?.heading}
                  </span>
                </div>
                <div className="bg-black/25 border border-gold-rich/25 rounded-lg px-3 py-2">
                  <span className="text-[10px] uppercase tracking-wider text-gold-highlight/80 font-bold block">
                    Institution &amp; Size
                  </span>
                  <span className="font-semibold text-cream-parchment">
                    {confirmedData.registration.collegeName} ({confirmedData.registration.teamSize} Warriors)
                  </span>
                </div>
              </div>
            </div>

            {/* SMTP Confirmation Banner */}
            <div
              className={`w-full rounded-xl border px-4 py-2.5 text-xs flex items-center justify-center gap-2 text-left ${
                confirmedData.emailSent
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                  : 'bg-amber-50 border-gold-rich text-dark-chocolate'
              }`}
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{confirmedData.emailStatusMessage}</span>
            </div>

            {/* Registered Squad Roster */}
            <div className="w-full text-left bg-light-surface-container-lowest border-2 border-gold-rich/70 rounded-xl p-4 text-xs sm:text-sm flex flex-col gap-2">
              <div className="font-bold text-dark-chocolate border-b border-gold-rich/30 pb-1.5 flex items-center justify-between">
                <span>Squad Roster ({confirmedData.registration.teamSize} Members)</span>
                <span className="font-mono text-xs text-saffron font-bold">{confirmedData.teamId}</span>
              </div>
              <div className="flex items-start gap-2 bg-amber-50/70 border border-gold-rich/30 rounded-lg px-3 py-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-dark-chocolate text-gold-highlight font-bold text-[10px] uppercase shrink-0">
                  Leader
                </span>
                <span className="text-navy-ink break-all">
                  <strong>{confirmedData.registration.leader.name}</strong> · Roll No. / Reg. No.: {confirmedData.registration.leader.rollNo} · {confirmedData.registration.collegeName} · {confirmedData.registration.leader.phone} · {confirmedData.registration.leader.email}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-navy-ink/90">
                {confirmedData.registration.members.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 px-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-peacock-green shrink-0 mt-0.5" />
                    <span className="break-all">
                      <strong>{m.name}</strong> · Roll No. / Reg. No.: {m.rollNo} · {m.collegeName || confirmedData.registration.collegeName} · {m.phone} · {m.email}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brochure & Official Social Handles Card */}
            <div className="w-full bg-dark-chocolate text-cream-parchment border-2 border-gold-rich rounded-xl p-4 flex flex-col gap-3 text-center">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] uppercase tracking-widest text-gold-highlight font-bold">
                  Official Brochure &amp; Community Channels
                </span>
                <p className="text-xs text-cream-parchment/85">
                  Access the Chakravyuh 2.0 brochure and join our official channels for announcements.
                </p>
              </div>

              <a
                href={SITE_CONFIG.DOCUMENTS.BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-gold-highlight via-gold-rich to-gold-highlight text-dark-chocolate font-headline text-xs uppercase font-black tracking-wider hover:brightness-105 transition-all shadow-md"
              >
                <span>Open Official Brochure</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={SITE_CONFIG.COMMUNITIES.WHATSAPP_JOIN_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-[#25D366] text-[#0A2914] text-xs font-bold hover:brightness-105 transition-all"
                >
                  WhatsApp Community
                </a>
                <a
                  href={SITE_CONFIG.COMMUNITIES.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-[#E1306C] text-white text-xs font-bold hover:brightness-105 transition-all"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.COMMUNITIES.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-[#0A66C2] text-white text-xs font-bold hover:brightness-105 transition-all"
                >
                  LinkedIn (Chakravyuh Hackathon)
                </a>
              </div>
            </div>

            <RibbonButton
              type="button"
              onClick={onClose}
              variant="primary"
              size="md"
            >
              Done &amp; Return to Site
            </RibbonButton>
          </div>
        )}
      </div>
    </div>
  );
};
