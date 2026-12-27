# Contact Management & Notification System — Setup & Deployment Guide

This guide connects your redesigned portfolio **Contact Me** page to:
1. **Google Sheets** (exact-once storage, default `"New"` status, dropdown tracking, separate notification logs)
2. **Gmail** (automatic HTML notification with visitor's validated Email as `Reply-To`)
3. **Official Meta WhatsApp Cloud API** (automatic approved-template alert — zero unofficial hacks, zero credentials in React or GitHub)

---

## 1. Google Sheets Column Structure

Running `setupSheets()` in Apps Script automatically creates and formats **two tabs** in your spreadsheet:

### Tab 1: `Enquiries`
| Col | Header | Description |
| --- | --- | --- |
| A | `Timestamp` | Submission timestamp (`yyyy-MM-dd HH:mm:ss` in `TIMEZONE`) |
| B | `Full Name` | Validated & sanitized visitor name |
| C | `Email Address` | Validated email address |
| D | `Phone Number` | Optional validated phone number (blank if omitted) |
| E | `Subject` | Enquiry subject |
| F | `Message` | Full message body (formula-injection sanitized) |
| G | `Enquiry Status` | Defaults to **`New`** with dropdown: `New`, `In Progress`, `Replied`, `Archived` |
| H | `Submission ID` | Unique UUID (plain text `"@"`) used for exact-once deduplication |
| I | `Email Notification` | `Pending`, `Accepted`, `Failed`, or `Skipped` *(acceptance ≠ guaranteed inbox delivery)* |
| J | `WhatsApp Notification` | `Pending`, `Accepted`, `Failed`, or `Skipped` *(HTTP 2xx acceptance ≠ final device delivery; webhooks needed for delivery receipts)* |
| K | `Notification Notes` | Error detail summary if either channel failed (enquiry is never lost) |

> **Existing `Sheet1` preserved:** `setupSheets()` creates/manages the dedicated `Enquiries` and `Notification Logs` tabs and refuses to overwrite an existing tab whose headers do not match (such as `Sheet1` with historical submissions).

### Tab 2: `Notification Logs`
| Col | Header | Description |
| --- | --- | --- |
| A | `Timestamp` | Alert attempt timestamp |
| B | `Submission ID` | Links back to `Enquiries` row |
| C | `Channel` | `Gmail` or `WhatsApp` |
| D | `Status` | `Sent`, `Failed`, or `Skipped` |
| E | `HTTP Code` | `200`, Meta HTTP error code, or `ERR` |
| F | `Details` | Confirmation or sanitized API error message (never contains tokens) |

---

## 2. Upgrade Your Existing Google Apps Script Project

You can upgrade your **existing** deployed Apps Script project so your current `SCRIPT_URL` in `src/components/contact/contactData.js` stays unchanged:

1. Open your existing Google Sheet → **Extensions → Apps Script**.
2. Back up your existing code into a local note if desired.
3. Replace the contents of `Code.gs` with the full code from [Code.gs](./Code.gs).
4. Click **Save** (`Ctrl+S`).

*(If using a standalone Apps Script project rather than one attached to a Sheet, set `SPREADSHEET_ID` in Step 3 from the Sheet URL: `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`.)*

---

## 3. Configure Script Properties Securely

**Never put API tokens, passwords, or private IDs inside React files or GitHub.**

In Apps Script Editor → **Project Settings (gear icon) → Script Properties → Add script property**:

| Property Name | Required | Example Value |
| --- | --- | --- |
| `SPREADSHEET_ID` | **Strongly Recommended** | *(ID from Sheet URL — ensures deterministic web app writes even for bound scripts)* |
| `ADMIN_EMAIL` | Yes (Gmail) | `prabhavd2004@gmail.com` |
| `SHEET_NAME` | No | `Enquiries` *(keep separate from `Sheet1`)* |
| `LOG_SHEET_NAME` | No | `Notification Logs` |
| `PORTFOLIO_NAME` | No | `Prabhav Deshpande Portfolio` |
| `TIMEZONE` | No | `Asia/Kolkata` |
| `RATE_LIMIT_GLOBAL_PER_MIN` | No | `15` |
| `RATE_LIMIT_EMAIL_PER_HOUR` | No | `5` |
| `WHATSAPP_ENABLED` | No | `false` *(change to `true` after Meta setup below)* |
| `WHATSAPP_API_VERSION` | No | `v27.0` *(verified latest Meta Graph API version, released Nov 4, 2026)* |
| `WHATSAPP_PHONE_NUMBER_ID` | If WhatsApp enabled | *(numeric Phone Number ID from Meta Console)* |
| `WHATSAPP_ACCESS_TOKEN` | If WhatsApp enabled | *(permanent System User token from Meta Business Settings)* |
| `WHATSAPP_RECIPIENT_NUMBER` | If WhatsApp enabled | `919481265714` *(country code + digits, no `+` or spaces)* |
| `WHATSAPP_TEMPLATE_NAME` | If WhatsApp enabled | `portfolio_new_enquiry` |
| `WHATSAPP_TEMPLATE_LANG` | No | `en_US` |

---

## 4. Initialize Sheets & Grant Permissions

1. In the Apps Script editor toolbar, select **`setupSheets`** from the function dropdown and click **Run**.
2. Approve the Google authorization prompt (Spreadsheet + MailApp + external URL fetch permissions).
3. Check your Google Sheet — confirm both **`Enquiries`** and **`Notification Logs`** tabs exist with formatted headers and the **`Enquiry Status`** dropdown.

---

## 5. Official Meta WhatsApp Cloud API Setup

Follow these steps to enable real, official WhatsApp alerts (keep `WHATSAPP_ENABLED = false` until Step 5.5 succeeds):

### 5.1 Create Meta Developer App
1. Go to [Meta for Developers](https://developers.facebook.com/) and sign in with your Meta account.
2. Click **Create App → Other → Business**.
3. Give it a name (e.g., `Portfolio Alerts`) and link it to your **Meta Business Portfolio**.
4. Inside the App Dashboard, find **WhatsApp** and click **Set up**.

### 5.2 Add Phone Numbers & Get Phone Number ID
1. Under **WhatsApp → API Setup**, note your **Phone Number ID** (for initial testing you can use Meta's provided test sender number; for production, add and verify a dedicated WhatsApp Business sender number).
2. Add your personal WhatsApp number (`+91 9481265714`) to the **To** recipient list (verify via OTP if using the Meta test number).
3. Save the **Phone Number ID** into Apps Script property `WHATSAPP_PHONE_NUMBER_ID`.
4. Save your recipient number in E.164 digits without `+` (e.g. `919481265714`) into `WHATSAPP_RECIPIENT_NUMBER`.

### 5.3 Create a Permanent System User Access Token (Do NOT rely on the 24-hour temp token)
1. Go to **Meta Business Settings → Users → System Users → Add**.
2. Create an Admin/Employee System User (e.g., `portfolio-alerts-bot`).
3. Click **Add Assets** → assign your **WhatsApp Account** with **Full Control** (or message-sending permission).
4. Click **Generate New Token** → select your app → check:
   - `whatsapp_business_messaging`
   - `whatsapp_business_management`
5. Set expiration to **Never** (or rotate periodically), copy the token **once**, and paste it directly into Apps Script property **`WHATSAPP_ACCESS_TOKEN`**.

### 5.4 Create & Approve the Notification Template
1. Open **WhatsApp Manager → Message Templates → Create Template**.
2. Follow the exact wording and 5 placeholders documented in [whatsapp-notification-template.md](./whatsapp-notification-template.md).
3. Submit for Meta review and wait until status shows **Approved** (utility templates typically approve in minutes).
4. Set `WHATSAPP_TEMPLATE_NAME = portfolio_new_enquiry` and `WHATSAPP_TEMPLATE_LANG = en_US` in Script Properties.

### 5.5 Enable & Test WhatsApp
1. Set `WHATSAPP_ENABLED = true` in Script Properties.
2. In Apps Script Editor, run **`testWhatsAppNotification`**.
3. Check **Execution log** for `"status":"Accepted"` (Meta accepted/queued the message; final device delivery requires webhooks) and confirm the message arrives on your WhatsApp.

---

## 6. Deploy Updated Web App (Keep the Same URL)

1. In Apps Script Editor, click **Deploy → Manage deployments**.
2. Click the **Edit (pencil)** icon on your existing Web App deployment.
3. Under **Version**, choose **New version** (e.g., `v2 — Contact Management + Gmail + WhatsApp`).
4. Confirm:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Click **Deploy**.
6. Your existing `SCRIPT_URL` in `src/components/contact/contactData.js` stays identical! *(If you ever create a brand-new deployment instead, copy the new `/exec` URL into `SCRIPT_URL`.)*

---

## 7. End-to-End Testing Checklist

1. **Health Check:** Open your `SCRIPT_URL` in a browser → confirm JSON response `{"status":"ok","service":"Portfolio Contact Management API",...}`.
2. **Gmail Test (Backend):** Run `testGmailNotification` in Apps Script → confirm styled HTML email arrives with `Reply-To` set and `STATUS: NEW` badge.
3. **WhatsApp Test (Backend):** Run `testWhatsAppNotification` in Apps Script → confirm WhatsApp template message arrives.
4. **Frontend Validation:** On `/contact`, test:
   - Empty submission (blocked, 4 inline errors, no request)
   - Whitespace-only values (blocked)
   - Invalid email (`abc@`) (blocked)
   - Invalid optional phone (`123`) (blocked)
   - Valid email with blank phone (allowed)
   - Valid email with valid phone (allowed)
5. **Live End-to-End Submission:** Submit a clearly marked test enquiry (`Full Name: [TEST] Verification`, your email, subject, message):
   - Button shows `Sending...` with spinner and is disabled.
   - Row appears **once** in `Enquiries` with `Enquiry Status = New`.
   - `Email Notification` = `Accepted` (MailApp accepted; verify Gmail inbox received it and hitting Reply targets the submitted email).
   - `WhatsApp Notification` = `Accepted` (Meta API accepted/queued if enabled; verify device receipt) or `Skipped`.
   - Form resets **only after** confirmed success.
6. **Duplicate Prevention:** Quickly resend the exact same submission within 15 seconds → client blocks duplicate; sending the same `submissionId` directly to `doPost` returns `{"status":"duplicate"}` with **zero** extra rows.
7. **Failure Isolation Test:** Temporarily set `WHATSAPP_ACCESS_TOKEN` to an invalid value and submit a test enquiry:
   - Enquiry **still saves** cleanly in `Enquiries` with `Enquiry Status = New`.
   - `WhatsApp Notification` shows **`Failed`**, `Notification Notes` logs the error, and `Notification Logs` records the HTTP status — **no data lost, no duplicate row**.
   - Restore your real `WHATSAPP_ACCESS_TOKEN` afterward.
8. **Cleanup:** Delete test rows from `Enquiries` and `Notification Logs` before going live.

---

## 8. Security & Quota Notes
- **Frontend safety:** Zero credentials, spreadsheet IDs, or WhatsApp tokens exist anywhere in `src/`.
- **Anti-spam & rate limiting:** Hidden honeypot field (`website`) silently drops naive bots; client cooldown + server `LockService` + `CacheService` rate limiting (`RATE_LIMIT_GLOBAL_PER_MIN`, `RATE_LIMIT_EMAIL_PER_HOUR`) + `Submission ID` dedupe stop duplicates, quota abuse, and race conditions.
- **Formula safety:** Inputs beginning with `=`, `+`, `-`, `@`, `\t`, `\r`, `\n`, or leading whitespace before trigger characters are prefixed with `'` before writing to Google Sheets. Phone Number and Submission ID cells are additionally formatted strictly as plain text (`"@"`).
- **HTML safety:** All visitor fields are HTML-escaped inside the Gmail template.
- **Gmail daily quota:** Personal Gmail accounts typically allow **100 recipients/day** via `MailApp` (Google Workspace accounts allow **1,500/day**).
- **WhatsApp pricing/limits:** Utility template messages sent to your own number fall under Meta's Cloud API utility conversation/message policies; keep `WHATSAPP_ENABLED = false` if you only want Gmail alerts.
