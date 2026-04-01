import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import { COMPANY, THANK_YOU_PDF_MESSAGE, WELCOME_PDF_MESSAGE } from '@/constants/company';
import type { UserProfile } from '@/types/profile';
import type { OrderDraft } from '@/types/order';

export const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
};

export const generateReference = (prefix: string = 'BN'): string => {
  const d = new Date();
  return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getTime()).slice(-4)}`;
};

function validateOrderForPdf(order: OrderDraft): string | null {
  if (!order.lines?.length) return 'Add at least one item before generating a PDF.';
  const hasValidLine = order.lines.some((l) => l.name.trim() && l.quantity > 0);
  if (!hasValidLine) return 'Order lines are invalid. Please review your cart.';
  return null;
}

function validateProfileForPdf(profile: UserProfile): string | null {
  if (!profile.displayName.trim()) return 'Profile name is required for PDF generation.';
  if (!profile.email.trim()) return 'Profile email is required for PDF generation.';
  if (!profile.phone.trim()) return 'Profile phone is required for PDF generation.';
  return null;
}

function linesHtml(lines: OrderDraft['lines']): string {
  if (!lines.length) return '<tr><td colspan="2">No line items</td></tr>';
  return lines
    .map(
      (l) => `
    <tr>
      <td>${escapeHtml(l.name)}</td>
      <td style="text-align:center;font-weight:600;">${l.quantity}</td>
    </tr>
  `
    )
    .join('');
}

export function buildOrderPdfHtml(profile: UserProfile, order: OrderDraft): string {
  const formattedDate = escapeHtml(
    new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  );
  const reference = generateReference('BN');
  const addrCompany = COMPANY.addressLines.map((l) => escapeHtml(l)).join('<br/>');

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BoilerNest — Order summary</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          @page { margin: 15mm; size: A4; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            padding: 0;
            color: #1b1b1f;
            background: #ffffff;
            line-height: 1.55;
            font-size: 11px;
          }
          .header-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            padding-bottom: 12px;
            border-bottom: 2px solid #0d4f5c;
            margin-bottom: 14px;
          }
          .header-brand h1 {
            font-size: 22px;
            color: #0d4f5c;
            margin-bottom: 4px;
            font-weight: 700;
          }
          .header-brand p { color: #5c6670; font-size: 10px; }
          .header-meta {
            min-width: 190px;
            background: #f1f6f3;
            border: 1px solid #d0e3d9;
            border-radius: 8px;
            padding: 10px 12px;
          }
          .meta-row { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 6px; font-size: 10px; }
          .meta-row:last-child { margin-bottom: 0; }
          .meta-label { font-weight: 600; color: #355742; text-transform: uppercase; font-size: 8px; }
          .meta-value { font-weight: 700; color: #0d4f5c; text-align: right; }
          .welcome {
            background: linear-gradient(135deg, #f7f3ee 0%, #ffffff 100%);
            border-radius: 10px;
            padding: 14px 16px;
            margin-bottom: 14px;
            border: 1px solid #e8e0d6;
          }
          .welcome h2 { font-size: 14px; color: #0d4f5c; margin-bottom: 8px; }
          .welcome p { color: #444; font-size: 10.5px; }
          .card {
            border: 1px solid #e0e0e0;
            border-radius: 10px;
            padding: 14px 16px;
            margin-bottom: 14px;
            background: #fafafa;
            page-break-inside: avoid;
          }
          .card h2 {
            font-size: 13px;
            color: #0d4f5c;
            margin-bottom: 10px;
            font-weight: 600;
            border-bottom: 1px solid #e0e0e0;
            padding-bottom: 8px;
          }
          .company-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 10px; }
          .company-grid div { color: #333; }
          table.order-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
          table.order-table th, table.order-table td { padding: 8px 6px; border-bottom: 1px solid #eee; text-align: left; }
          table.order-table th { color: #0d4f5c; font-size: 9px; text-transform: uppercase; }
          .notes {
            background: #fff9e6;
            border-left: 3px solid #c97b4a;
            padding: 10px 12px;
            margin-top: 8px;
            font-size: 10px;
            white-space: pre-wrap;
          }
          .profile-footer {
            margin-top: 6px;
            padding: 14px;
            border-radius: 10px;
            background: #0e1216;
            color: #f7f3ee;
          }
          .profile-footer h2 { color: #c97b4a; font-size: 12px; margin-bottom: 10px; }
          .profile-row { display: flex; gap: 10px; margin-bottom: 6px; font-size: 10px; }
          .emoji { font-size: 28px; line-height: 1; }
          .thankyou {
            text-align: center;
            padding: 16px;
            color: #5c6670;
            font-size: 10px;
            border-top: 1px solid #e0e0e0;
            margin-top: 8px;
          }
        </style>
      </head>
      <body>
        <div class="header-top">
          <div class="header-brand">
            <h1>${escapeHtml(COMPANY.legalName)}</h1>
            <p>${escapeHtml(COMPANY.tagline)}</p>
          </div>
          <div class="header-meta">
            <div class="meta-row"><span class="meta-label">Reference</span><span class="meta-value">${reference}</span></div>
            <div class="meta-row"><span class="meta-label">Prepared on</span><span class="meta-value">${formattedDate}</span></div>
          </div>
        </div>

        <div class="welcome">
          <h2>Welcome</h2>
          <p>${escapeHtml(WELCOME_PDF_MESSAGE)}</p>
        </div>

        <div class="card">
          <h2>Company information</h2>
          <div class="company-grid">
            <div><strong>Email</strong><br/>${escapeHtml(COMPANY.email)}</div>
            <div><strong>Phone</strong><br/>${escapeHtml(COMPANY.phone)}</div>
            <div style="grid-column: 1 / -1;"><strong>Address</strong><br/>${addrCompany}</div>
            <div style="grid-column: 1 / -1;"><strong>Hours</strong><br/>${escapeHtml(COMPANY.hours)}</div>
            <div style="grid-column: 1 / -1; font-size: 9px; color: #666;">${escapeHtml(COMPANY.registrationNote)}</div>
          </div>
        </div>

        <div class="card">
          <h2>Order summary</h2>
          <table class="order-table">
            <thead><tr><th>Item</th><th style="width:80px;">Qty</th></tr></thead>
            <tbody>${linesHtml(order.lines)}</tbody>
          </table>
          ${order.serviceAddress.trim() ? `<p style="margin-top:10px;font-size:10px;"><strong>Service address</strong><br/>${escapeHtml(order.serviceAddress)}</p>` : ''}
          ${order.preferredDate.trim() ? `<p style="margin-top:8px;font-size:10px;"><strong>Preferred date</strong><br/>${escapeHtml(order.preferredDate)}</p>` : ''}
          ${order.notes.trim() ? `<div class="notes">${escapeHtml(order.notes).replace(/\n/g, '<br/>')}</div>` : ''}
        </div>

        <div class="profile-footer">
          <h2>Your profile</h2>
          <div style="display:flex;gap:12px;align-items:flex-start;">
            <div class="emoji">${escapeHtml(profile.emoji)}</div>
            <div style="flex:1;">
              <div class="profile-row"><strong>Name</strong> ${escapeHtml(profile.displayName)}</div>
              <div class="profile-row"><strong>Email</strong> ${escapeHtml(profile.email)}</div>
              <div class="profile-row"><strong>Phone</strong> ${escapeHtml(profile.phone)}</div>
              ${profile.address.trim() ? `<div class="profile-row"><strong>Address</strong> ${escapeHtml(profile.address)}</div>` : ''}
            </div>
          </div>
        </div>

        <div class="thankyou">
          <p>${escapeHtml(THANK_YOU_PDF_MESSAGE)}</p>
        </div>
      </body>
    </html>
  `;
}

export async function generateAndShareOrderPdf(profile: UserProfile, order: OrderDraft): Promise<void> {
  const profileError = validateProfileForPdf(profile);
  if (profileError) throw new Error(profileError);
  const orderError = validateOrderForPdf(order);
  if (orderError) throw new Error(orderError);

  const html = buildOrderPdfHtml(profile, order);
  const fileRef = generateReference('ORDER');
  const printOptions = {
    html,
    base64: Platform.OS === 'web',
    width: 595,
    height: 842,
  };

  const result = await Print.printToFileAsync(printOptions);

  if (Platform.OS === 'web') {
    if (result.base64 && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${result.base64}`;
      link.download = `BoilerNest_${fileRef}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      Alert.alert('Success', 'PDF downloaded.');
    } else {
      Alert.alert('Download error', 'Unable to generate PDF in this browser.');
    }
    return;
  }

  const sharingAvailable = await Sharing.isAvailableAsync();
  if (sharingAvailable) {
    await Sharing.shareAsync(result.uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Save or share your BoilerNest summary',
      UTI: 'com.adobe.pdf',
    });
  } else {
    Alert.alert('PDF ready', 'Sharing is not available on this device.');
  }
}
