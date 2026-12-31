import { z } from 'zod';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_REGEX = /^\d{10}$/;
export const GITHUB_REGEX = /^(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]+(\/[A-Za-z0-9_.-]+)*\/?$/i;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_REGEX.test(value.trim());
}

export function isValidGithub(value: string): boolean {
  return GITHUB_REGEX.test(value.trim());
}

export interface LeaderInput {
  name: string;
  phone: string;
  email: string;
  rollNo: string;
  github: string;
}

export interface MemberInput {
  name: string;
  phone: string;
  email: string;
  rollNo: string;
  collegeName: string;
}

export interface RegistrationPayload {
  teamName: string;
  collegeName: string;
  problemStatementId: string;
  teamSize: 3 | 4 | 5;
  leader: LeaderInput;
  members: MemberInput[];
  consent: boolean;
}

export interface ConfirmedRegistration {
  teamId: string;
  paymentId: string;
  orderId: string;
  paymentStatus: 'CONFIRMED';
  paymentMode: 'live';
  amountInr: number;
  emailSent: boolean;
  emailStatusMessage: string;
  registeredAt: string;
  registration: RegistrationPayload;
}

export const memberSchema = z.object({
  name: z.string().trim().min(2, 'Enter valid input').max(100, 'Input too long'),
  phone: z.string().trim().regex(PHONE_REGEX, 'Enter valid input'),
  email: z.string().trim().max(160, 'Input too long').regex(EMAIL_REGEX, 'Enter valid input'),
  rollNo: z.string().trim().min(2, 'Enter valid input').max(40, 'Input too long'),
  collegeName: z.string().trim().min(2, 'Enter valid input').max(180, 'Input too long'),
});

export const leaderSchema = z.object({
  name: z.string().trim().min(2, 'Enter valid input').max(100, 'Input too long'),
  phone: z.string().trim().regex(PHONE_REGEX, 'Enter valid input'),
  email: z.string().trim().max(160, 'Input too long').regex(EMAIL_REGEX, 'Enter valid input'),
  rollNo: z.string().trim().min(2, 'Enter valid input').max(40, 'Input too long'),
  github: z.string().trim().max(200, 'Input too long').regex(GITHUB_REGEX, 'Enter valid input'),
});

export const registrationPayloadSchema = z
  .object({
    teamName: z.string().trim().min(2, 'Enter valid input').max(100, 'Input too long'),
    collegeName: z.string().trim().min(2, 'Enter valid input').max(180, 'Input too long'),
    problemStatementId: z.string().trim().min(1, 'Enter valid input').max(32, 'Input too long'),
    teamSize: z.union([z.literal(3), z.literal(4), z.literal(5)]),
    leader: leaderSchema,
    members: z.array(memberSchema).max(4),
    consent: z.literal(true),
  })
  .refine((data) => data.members.length === data.teamSize - 1, {
    message: 'Member count must match team size minus team leader',
    path: ['members'],
  });

export interface FeeBreakdown {
  baseFeeInr: number;
  gstInr: number;
  upfrontFeeInr: number;
  totalInr: number;
  baseFeePaise: number;
  gstPaise: number;
  upfrontFeePaise: number;
  totalPaise: number;
}

export const REGISTRATION_FEE_PAISE = 24950; // ₹249.50 (50% New Year Offer on ₹499.00)
export const REGISTRATION_GST_PAISE = 589; // ₹5.89 (50% of ₹11.78)
export const REGISTRATION_UPFRONT_PAISE = 808; // ₹8.08 (50% of ₹16.16)

export function formatInr(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

export function getRegistrationFeeBreakdown(): FeeBreakdown {
  const baseFeePaise = REGISTRATION_FEE_PAISE;
  const gstPaise = REGISTRATION_GST_PAISE;
  const upfrontFeePaise = REGISTRATION_UPFRONT_PAISE;
  const totalPaise = baseFeePaise + gstPaise + upfrontFeePaise; // 26347 paise = ₹263.47

  return {
    baseFeeInr: Number((baseFeePaise / 100).toFixed(2)),
    gstInr: Number((gstPaise / 100).toFixed(2)),
    upfrontFeeInr: Number((upfrontFeePaise / 100).toFixed(2)),
    totalInr: Number((totalPaise / 100).toFixed(2)),
    baseFeePaise,
    gstPaise,
    upfrontFeePaise,
    totalPaise,
  };
}
