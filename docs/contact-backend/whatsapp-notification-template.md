# Official Meta WhatsApp Cloud API Notification Template

Create this template in **Meta Business Suite → WhatsApp Manager → Message Templates → Create Template**.

## Template Metadata
- **Category:** `UTILITY`
- **Template Name:** `portfolio_new_enquiry` *(lowercase letters, numbers, and underscores only)*
- **Language:** `English (US)` (`en_US`)

## Header (Optional)
- **Type:** `Text`
- **Value:** `New Portfolio Enquiry`

## Body (Exact Text)
Copy and paste this exact body so the 5 placeholders match `Code.gs` (`sendWhatsAppNotification_`):

```text
You have received a new enquiry on your portfolio.

Name: {{1}}
Email: {{2}}
Phone: {{3}}
Subject: {{4}}
Received: {{5}}

Please check your Gmail or Google Sheets "Enquiries" tab to read the full message and update its status.
```

## Sample Values (Required by Meta Review)
| Placeholder | Maps To (`Code.gs`) | Sample Value for Review |
| --- | --- | --- |
| `{{1}}` | Full Name (max 80 chars) | `Aarav Sharma` |
| `{{2}}` | Email Address (max 120 chars) | `aarav.sharma@example.com` |
| `{{3}}` | Phone Number or `"Not provided"` (max 30 chars) | `+91 98765 43210` |
| `{{4}}` | Subject (max 120 chars) | `Full-Stack Internship Opportunity` |
| `{{5}}` | Timestamp + Timezone (max 45 chars) | `2026-12-27 10:45:00 Asia/Kolkata` |

## Footer (Optional)
```text
Prabhav Deshpande Portfolio Alerts
```

## Notes
- Meta **prohibits** newlines (`\n`), tabs (`\t`), or more than 4 consecutive spaces inside template parameter values. `sanitizeTemplateParam_` in `Code.gs` handles this automatically.
- Do **not** include the full free-form message body directly inside a Meta template parameter if it may be very long; linking back to Gmail / Google Sheets keeps delivery fast, reliable, and compliant with Meta utility-template limits.
- Make sure the template status is **Approved** before setting `WHATSAPP_ENABLED = true` in Apps Script Properties.
