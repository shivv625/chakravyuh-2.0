import { SITE_CONFIG } from '@/content/site';
import { formatInr, RegistrationPayload } from '@/lib/registration';

export interface ParticipantRecipient {
  name: string;
  email: string;
  role: string;
  rollNo: string;
  phone: string;
  collegeName?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildParticipantConfirmationEmail(params: {
  recipient: ParticipantRecipient;
  teamId: string;
  paymentId: string;
  orderId: string;
  amountInr: number;
  baseFeeInr: number;
  gstInr: number;
  upfrontFeeInr?: number;
  psTitle: string;
  psCode: string;
  registration: RegistrationPayload;
}): { subject: string; text: string; html: string } {
  const {
    recipient,
    teamId,
    paymentId,
    orderId,
    amountInr,
    baseFeeInr,
    gstInr,
    upfrontFeeInr = 0,
    psTitle,
    psCode,
    registration,
  } = params;

  const brochureUrl = SITE_CONFIG.DOCUMENTS.BROCHURE_URL;
  const instagramUrl = SITE_CONFIG.COMMUNITIES.INSTAGRAM_URL;
  const linkedinUrl = SITE_CONFIG.COMMUNITIES.LINKEDIN_URL;
  const whatsappUrl = SITE_CONFIG.COMMUNITIES.WHATSAPP_JOIN_LINK;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://chakravyuh.gita.edu.in';

  const safeRecipientName = escapeHtml(recipient.name);
  const safeRecipientRole = escapeHtml(recipient.role);
  const safeTeamName = escapeHtml(registration.teamName);
  const safeCollege = escapeHtml(registration.collegeName);
  const safeTeamId = escapeHtml(teamId);
  const safePsCode = escapeHtml(psCode);
  const safePsTitle = escapeHtml(psTitle);
  const safePaymentId = escapeHtml(paymentId);
  const safeOrderId = escapeHtml(orderId);

  const allRoster: ParticipantRecipient[] = [
    {
      name: registration.leader.name,
      email: registration.leader.email,
      role: 'Team Leader',
      rollNo: registration.leader.rollNo,
      phone: registration.leader.phone,
      collegeName: registration.collegeName,
    },
    ...registration.members.map((m, idx) => ({
      name: m.name,
      email: m.email,
      role: `Member ${idx + 2}`,
      rollNo: m.rollNo,
      phone: m.phone,
      collegeName: m.collegeName || registration.collegeName,
    })),
  ];

  const rosterRowsHtml = allRoster
    .map((member) => {
      const isCurrentRecipient =
        member.email.trim().toLowerCase() === recipient.email.trim().toLowerCase() &&
        member.name.trim().toLowerCase() === recipient.name.trim().toLowerCase();
      const rowBg = isCurrentRecipient ? 'background:#FFF3D1;' : 'background:#FFFDF8;';

      return `
      <tr style="${rowBg}">
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#6B3A1E;font-weight:700;">${escapeHtml(member.role)}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#1B2A41;"><strong>${escapeHtml(member.name)}</strong>${isCurrentRecipient ? ' <span style="color:#B8521A;font-size:11px;">(You)</span>' : ''}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#1B2A41;">${escapeHtml(member.collegeName || registration.collegeName)}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#1B2A41;">${escapeHtml(member.rollNo)}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#1B2A41;">${escapeHtml(member.phone)}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #ead5ac;color:#1B2A41;">${escapeHtml(member.email)}</td>
      </tr>`;
    })
    .join('');

  const feeBreakdownParts = [`₹${formatInr(baseFeeInr)} Registration Fee`];
  if (gstInr > 0) feeBreakdownParts.push(`₹${formatInr(gstInr)} GST`);
  if (upfrontFeeInr > 0) feeBreakdownParts.push(`₹${formatInr(upfrontFeeInr)} Upfront Fees`);

  const feeSummaryText =
    feeBreakdownParts.length > 1
      ? `₹${formatInr(amountInr)} Verified (${feeBreakdownParts.join(' + ')})`
      : `₹${formatInr(amountInr)} Verified`;

  const subject = `[Chakravyuh 2.0] Welcome ${recipient.name}! Team ${registration.teamName} (${teamId})`;

  const text = [
    `CHAKRAVYUH 2.0 — REGISTRATION & PAYMENT CONFIRMED`,
    ``,
    `Greetings ${recipient.name} (${recipient.role}),`,
    ``,
    `Your squad "${registration.teamName}" is officially registered for CHAKRAVYUH 2.0 — National Level 24-Hour Hackathon at GITA Autonomous College, Bhubaneswar!`,
    ``,
    `--- YOUR OFFICIAL CREDENTIALS ---`,
    `Participant Name : ${recipient.name}`,
    `Role             : ${recipient.role}`,
    `Team Name        : ${registration.teamName}`,
    `Unique Team Code : ${teamId}`,
    `College          : ${registration.collegeName}`,
    `Problem Statement: ${psCode} — ${psTitle}`,
    `Payment ID       : ${paymentId}`,
    `Order ID         : ${orderId}`,
    `Amount Paid      : ${feeSummaryText}`,
    ``,
    `--- OFFICIAL EVENT BROCHURE ---`,
    `Download / View Brochure: ${brochureUrl}`,
    ``,
    `--- STAY CONNECTED (OFFICIAL SOCIAL HANDLES) ---`,
    `WhatsApp Community : ${whatsappUrl}`,
    `Instagram          : ${instagramUrl}`,
    `LinkedIn           : ${linkedinUrl} (Chakravyuh Hackathon)`,
    `Official Website   : ${siteUrl}`,
    `Support Email      : hack@chakravyuh.space`,
    ``,
    `Please keep your Unique Team Code (${teamId}) safe for campus check-in and project evaluations.`,
  ].join('\n');

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Chakravyuh 2.0 Registration Confirmation</title>
</head>
<body style="margin:0;padding:20px 10px;background-color:#1A0B04;font-family:'Segoe UI',Arial,sans-serif;color:#1B2A41;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:650px;margin:0 auto;background:#FFF6E3;border:3px solid #D9961F;border-radius:14px;overflow:hidden;">
    <!-- Header Banner -->
    <tr>
      <td style="background:#3A1D0E;padding:28px 24px;text-align:center;border-bottom:4px solid #F2B84B;">
        <p style="margin:0;color:#F2B84B;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;font-weight:800;">
          CHAKRAVYUH 2.0 · GITA AUTONOMOUS COLLEGE · BPUT
        </p>
        <h1 style="margin:10px 0 6px;color:#FFF6E3;font-size:26px;line-height:1.25;">
          Official Gate Pass &amp; Confirmation
        </h1>
        <p style="margin:0;color:#EAD5AC;font-size:13px;">
          Break The Chakravyuh · 24-Hour National Level Hackathon
        </p>
      </td>
    </tr>

    <!-- Personalized Greeting & Message -->
    <tr>
      <td style="padding:26px 24px 16px;">
        <p style="margin:0 0 12px;font-size:16px;color:#3A1D0E;">
          Greetings <strong>${safeRecipientName}</strong> <span style="display:inline-block;padding:2px 8px;background:#F6E5C3;border:1px solid #D9961F;border-radius:999px;font-size:11px;font-weight:700;color:#6B3A1E;vertical-align:middle;">${safeRecipientRole}</span>,
        </p>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#1B2A41;">
          Welcome to the arena! Your registration and payment for squad <strong>${safeTeamName}</strong> have been successfully verified. Your team is officially enrolled for <strong>CHAKRAVYUH 2.0</strong> at GITA Autonomous College, Bhubaneswar.
        </p>

        <!-- Unique Team Code Plaque -->
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#3A1D0E;border:2px solid #F2B84B;border-radius:12px;margin-bottom:22px;">
          <tr>
            <td style="padding:20px 18px;text-align:center;">
              <div style="color:#EAD5AC;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:700;">
                Official Unique Team Code
              </div>
              <div style="color:#F2B84B;font-size:32px;font-weight:900;letter-spacing:4px;margin:8px 0 6px;font-family:'Courier New',monospace;">
                ${safeTeamId}
              </div>
              <div style="color:#FFF6E3;font-size:14px;font-weight:700;margin-bottom:8px;">
                Team: ${safeTeamName} · Warrior: ${safeRecipientName}
              </div>
              <div style="color:#EAD5AC;font-size:12px;">
                Payment ID: ${safePaymentId} · ${escapeHtml(feeSummaryText)}
              </div>
            </td>
          </tr>
        </table>

        <!-- Brochure CTA Card -->
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#FCF0D6;border:2px solid #D9961F;border-radius:10px;margin-bottom:22px;">
          <tr>
            <td style="padding:18px 18px;text-align:center;">
              <p style="margin:0 0 6px;font-size:13px;font-weight:800;color:#6B3A1E;text-transform:uppercase;letter-spacing:1px;">
                Official Hackathon Brochure &amp; Briefing
              </p>
              <p style="margin:0 0 14px;font-size:13px;color:#1B2A41;line-height:1.5;">
                Access the complete event brochure, rules, schedule, and guidelines from the official Chakravyuh 2.0 Drive folder below:
              </p>
              <a href="${brochureUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 24px;background:#E8761E;color:#FFFFFF;font-size:13px;font-weight:800;text-decoration:none;text-transform:uppercase;letter-spacing:1px;border-radius:8px;border:2px solid #3A1D0E;">
                View Official Brochure &rarr;
              </a>
              <p style="margin:10px 0 0;font-size:11px;color:#6B3A1E;word-break:break-all;">
                ${brochureUrl}
              </p>
            </td>
          </tr>
        </table>

        <!-- Squad & Problem Statement Summary -->
        <h3 style="margin:0 0 10px;color:#6B3A1E;font-size:14px;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ead5ac;padding-bottom:6px;">
          Squad &amp; Mission Details
        </h3>
        <p style="margin:4px 0;font-size:13px;"><strong>Participant Name:</strong> ${safeRecipientName} (${safeRecipientRole})</p>
        <p style="margin:4px 0;font-size:13px;"><strong>Team Name:</strong> ${safeTeamName}</p>
        <p style="margin:4px 0;font-size:13px;"><strong>Unique Team Code:</strong> ${safeTeamId}</p>
        <p style="margin:4px 0;font-size:13px;"><strong>College:</strong> ${safeCollege}</p>
        <p style="margin:4px 0;font-size:13px;"><strong>Problem Statement:</strong> ${safePsCode} — ${safePsTitle}</p>
        <p style="margin:4px 0 18px;font-size:13px;"><strong>Team Size:</strong> ${registration.teamSize} Members · <strong>Order ID:</strong> ${safeOrderId}</p>

        <!-- Roster Table -->
        <h3 style="margin:0 0 8px;color:#6B3A1E;font-size:14px;text-transform:uppercase;letter-spacing:1px;">
          Registered Squad Roster
        </h3>
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#FFFDF8;border:1px solid #D9961F;font-size:12px;margin-bottom:22px;">
          <thead>
            <tr style="background:#F6E5C3;text-align:left;color:#3A1D0E;">
              <th style="padding:9px 12px;">Role</th>
              <th style="padding:9px 12px;">Name</th>
              <th style="padding:9px 12px;">College</th>
              <th style="padding:9px 12px;">Roll / Reg. No.</th>
              <th style="padding:9px 12px;">Phone</th>
              <th style="padding:9px 12px;">Email</th>
            </tr>
          </thead>
          <tbody>
            ${rosterRowsHtml}
          </tbody>
        </table>

        <!-- Social Media Handles & Community Links -->
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#3A1D0E;border:2px solid #D9961F;border-radius:10px;margin-bottom:16px;">
          <tr>
            <td style="padding:18px;text-align:center;">
              <p style="margin:0 0 6px;color:#F2B84B;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1.2px;">
                Stay Connected · Official Channels
              </p>
              <p style="margin:0 0 14px;color:#EAD5AC;font-size:12px;">
                Join our official community handles for live announcements, shortlist updates, and war-room briefings:
              </p>
              <p style="margin:0;line-height:2.4;">
                <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:3px 5px;padding:7px 14px;background:#25D366;color:#0A2914;font-size:12px;font-weight:800;text-decoration:none;border-radius:6px;">
                  WhatsApp Community
                </a>
                <a href="${instagramUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:3px 5px;padding:7px 14px;background:#E1306C;color:#FFFFFF;font-size:12px;font-weight:800;text-decoration:none;border-radius:6px;">
                  Instagram (@chakravyuh_hackathon)
                </a>
                <a href="${linkedinUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:3px 5px;padding:7px 14px;background:#0A66C2;color:#FFFFFF;font-size:12px;font-weight:800;text-decoration:none;border-radius:6px;">
                  LinkedIn (Chakravyuh Hackathon)
                </a>
              </p>
            </td>
          </tr>
        </table>

        <p style="margin:0;font-size:12px;color:#6B3A1E;line-height:1.5;">
          Please retain your Unique Team Code (<strong>${safeTeamId}</strong>) for campus check-in, verification, and project submission. For queries, reply to <a href="mailto:hack@chakravyuh.space" style="color:#B8521A;font-weight:700;">hack@chakravyuh.space</a> or visit <a href="${siteUrl}" style="color:#B8521A;font-weight:700;">${siteUrl}</a>.
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background:#291206;padding:14px 24px;text-align:center;border-top:2px solid #D9961F;color:#EAD5AC;font-size:11px;">
        Organised by Coding &amp; Innovation Club, Dept. of CSE, GITA Autonomous College, Bhubaneswar · In assoc. with BPUT, Odisha
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
