/**
 * =====================================================================
 * PORTFOLIO CONTACT MANAGEMENT & NOTIFICATION BACKEND (Google Apps Script)
 * =====================================================================
 * Features:
 *  - Stores enquiries exactly once in a dedicated "Enquiries" tab
 *    (LockService + CacheService + Submission ID dedupe)
 *  - Preserves existing "Sheet1" and all historical submissions untouched
 *  - Auto-creates/formats "Enquiries" and "Notification Logs" via setupSheets()
 *  - Default Enquiry Status: "New" (dynamic dropdown matching getMaxRows())
 *  - Plain-text formatting ("@") for Phone Number & Submission ID columns
 *  - Strict server-side validation (including safe Submission ID pattern)
 *  - Honeypot spam trap + server-side rate limiting (global/min + per-email/hr)
 *  - Formula-injection sanitization covering =, +, -, @, tab, CR, LF, leading spaces
 *  - Automatic Gmail HTML notification with visitor's validated Email as Reply-To
 *  - Official Meta WhatsApp Cloud API notification (default Graph API v27.0)
 *  - Distinguishes notification "Accepted" from confirmed end-user delivery
 *  - Stores ALL secrets/tokens securely in Script Properties (never in frontend/GitHub)
 *  - Independent try/catch per notification channel; refuses unsynchronized
 *    writes if lock cannot be acquired during notification result updates
 *
 * REQUIRED / RECOMMENDED SCRIPT PROPERTIES
 * (Apps Script Editor → Project Settings → Script Properties):
 *
 *   SPREADSHEET_ID            (STRONGLY RECOMMENDED — even for bound scripts,
 *                              openById() is deterministic and reliable in web apps)
 *   ADMIN_EMAIL               (required for Gmail alerts) e.g. prabhavd2004@gmail.com
 *   SHEET_NAME                (optional, default: "Enquiries" — do NOT set to Sheet1
 *                              if Sheet1 contains legacy column headers)
 *   LOG_SHEET_NAME            (optional, default: "Notification Logs")
 *   PORTFOLIO_NAME            (optional, default: "Prabhav Deshpande Portfolio")
 *   TIMEZONE                  (optional, default: "Asia/Kolkata")
 *   RATE_LIMIT_GLOBAL_PER_MIN (optional, default: 15)
 *   RATE_LIMIT_EMAIL_PER_HOUR (optional, default: 5)
 *
 *   WHATSAPP_ENABLED          (optional, "true" or "false"; default: "false")
 *   WHATSAPP_API_VERSION      (optional, default: "v27.0" — verified Nov 2026)
 *   WHATSAPP_PHONE_NUMBER_ID  (required if WhatsApp enabled — from Meta Developer Console)
 *   WHATSAPP_ACCESS_TOKEN     (required if WhatsApp enabled — System User permanent token)
 *   WHATSAPP_RECIPIENT_NUMBER (required if WhatsApp enabled — digits only, e.g. 919481265714)
 *   WHATSAPP_TEMPLATE_NAME    (required if WhatsApp enabled — approved template name)
 *   WHATSAPP_TEMPLATE_LANG    (optional, default: "en_US")
 */

const ENQUIRIES_HEADERS = [
  "Timestamp",
  "Full Name",
  "Email Address",
  "Phone Number",
  "Subject",
  "Message",
  "Enquiry Status",
  "Submission ID",
  "Email Notification",
  "WhatsApp Notification",
  "Notification Notes",
];

const LOG_HEADERS = [
  "Timestamp",
  "Submission ID",
  "Channel",
  "Status",
  "HTTP Code",
  "Details",
];

const STATUS_OPTIONS = ["New", "In Progress", "Replied", "Archived"];

const LIMITS = {
  name: 100,
  email: 160,
  phone: 25,
  subject: 160,
  message: 3000,
  submissionIdMin: 8,
  submissionIdMax: 100,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_REGEX = /^[+\d\s\-()]+$/;
const SUBMISSION_ID_REGEX = /^[A-Za-z0-9_-]{8,100}$/;
const GRAPH_API_VERSION_REGEX = /^v\d+\.\d+$/;
const DEFAULT_WHATSAPP_API_VERSION = "v27.0";
const DEDUPE_CACHE_TTL_SECONDS = 300; // 5-minute fast duplicate guard
const CONTENT_DEDUPE_TTL_SECONDS = 120; // 2-minute identical content window

/* =====================================================================
 * CONFIGURATION HELPERS
 * ===================================================================== */

function parsePositiveInt_(raw, fallback) {
  const num = parseInt(String(raw || ""), 10);
  return Number.isFinite(num) && num > 0 ? num : fallback;
}

function getConfig_() {
  const props = PropertiesService.getScriptProperties();
  return {
    adminEmail: (props.getProperty("ADMIN_EMAIL") || "").trim(),
    spreadsheetId: (props.getProperty("SPREADSHEET_ID") || "").trim(),
    sheetName: (props.getProperty("SHEET_NAME") || "Enquiries").trim(),
    logSheetName: (props.getProperty("LOG_SHEET_NAME") || "Notification Logs").trim(),
    portfolioName: (props.getProperty("PORTFOLIO_NAME") || "Prabhav Deshpande Portfolio").trim(),
    timezone: (props.getProperty("TIMEZONE") || "Asia/Kolkata").trim(),
    rateLimitGlobalPerMin: parsePositiveInt_(props.getProperty("RATE_LIMIT_GLOBAL_PER_MIN"), 15),
    rateLimitEmailPerHour: parsePositiveInt_(props.getProperty("RATE_LIMIT_EMAIL_PER_HOUR"), 5),
    whatsappEnabled: String(props.getProperty("WHATSAPP_ENABLED") || "false").toLowerCase() === "true",
    whatsappApiVersion: (props.getProperty("WHATSAPP_API_VERSION") || DEFAULT_WHATSAPP_API_VERSION).trim(),
    whatsappPhoneNumberId: (props.getProperty("WHATSAPP_PHONE_NUMBER_ID") || "").trim(),
    whatsappAccessToken: (props.getProperty("WHATSAPP_ACCESS_TOKEN") || "").trim(),
    whatsappRecipientNumber: (props.getProperty("WHATSAPP_RECIPIENT_NUMBER") || "").replace(/\D/g, ""),
    whatsappTemplateName: (props.getProperty("WHATSAPP_TEMPLATE_NAME") || "").trim(),
    whatsappTemplateLang: (props.getProperty("WHATSAPP_TEMPLATE_LANG") || "en_US").trim(),
  };
}

function getSpreadsheet_(cfg) {
  // Explicit SPREADSHEET_ID is strongly recommended for deterministic web app execution
  if (cfg.spreadsheetId) {
    return SpreadsheetApp.openById(cfg.spreadsheetId);
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (!active) {
    throw new Error("No spreadsheet configured. Set SPREADSHEET_ID in Script Properties.");
  }
  return active;
}

/* =====================================================================
 * ONE-TIME SETUP — RUN MANUALLY FROM THE APPS SCRIPT EDITOR
 * Preserves existing Sheet1 and all historical submissions untouched.
 * ===================================================================== */

function setupSheets() {
  const cfg = getConfig_();
  const ss = getSpreadsheet_(cfg);

  // Enquiries Sheet (dedicated tab; never modifies or clears Sheet1)
  let enquiries = ss.getSheetByName(cfg.sheetName);
  if (!enquiries) {
    enquiries = ss.insertSheet(cfg.sheetName);
  }

  // Safety guard: refuse to overwrite an existing tab containing different legacy headers
  if (enquiries.getLastRow() > 0) {
    const existingHeaders = enquiries
      .getRange(1, 1, 1, Math.min(enquiries.getLastColumn(), ENQUIRIES_HEADERS.length))
      .getValues()[0]
      .map((cell) => String(cell || "").trim());
    const matchesExpected = ENQUIRIES_HEADERS.every(
      (expected, idx) => existingHeaders[idx] === expected
    );
    if (!matchesExpected) {
      throw new Error(
        `Tab "${cfg.sheetName}" already has data with different headers. ` +
          `To preserve historical submissions (e.g., in Sheet1), set SHEET_NAME to a dedicated tab name such as "Enquiries".`
      );
    }
  } else {
    enquiries.appendRow(ENQUIRIES_HEADERS);
  }

  const headerRange = enquiries.getRange(1, 1, 1, ENQUIRIES_HEADERS.length);
  headerRange
    .setValues([ENQUIRIES_HEADERS])
    .setFontWeight("bold")
    .setBackground("#0f172a")
    .setFontColor("#22d3ee")
    .setVerticalAlignment("middle");
  enquiries.setFrozenRows(1);
  enquiries.setRowHeight(1, 34);

  // Ensure row 2 exists safely before applying column formatting & validation
  if (enquiries.getMaxRows() < 2) {
    enquiries.insertRowAfter(1);
  }
  const dataRowCount = enquiries.getMaxRows() - 1;

  // Set readable column widths
  const widths = [165, 175, 220, 145, 210, 340, 130, 220, 145, 160, 280];
  widths.forEach((w, i) => enquiries.setColumnWidth(i + 1, w));

  // Store Phone Number (col D = 4) and Submission ID (col H = 8) strictly as plain text
  enquiries.getRange(2, 4, dataRowCount, 1).setNumberFormat("@");
  enquiries.getRange(2, 8, dataRowCount, 1).setNumberFormat("@");

  // Add Enquiry Status dropdown validation (col G = 7) strictly within sheet bounds
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(false)
    .build();
  enquiries.getRange(2, 7, dataRowCount, 1).setDataValidation(statusRule);

  // Notification Logs Sheet
  let logs = ss.getSheetByName(cfg.logSheetName);
  if (!logs) {
    logs = ss.insertSheet(cfg.logSheetName);
  }

  if (logs.getLastRow() === 0) {
    logs.appendRow(LOG_HEADERS);
  }

  logs
    .getRange(1, 1, 1, LOG_HEADERS.length)
    .setValues([LOG_HEADERS])
    .setFontWeight("bold")
    .setBackground("#0f172a")
    .setFontColor("#38bdf8")
    .setVerticalAlignment("middle");
  logs.setFrozenRows(1);
  logs.setRowHeight(1, 32);

  if (logs.getMaxRows() < 2) {
    logs.insertRowAfter(1);
  }
  // Store Submission ID (col B = 2) strictly as plain text in logs
  logs.getRange(2, 2, logs.getMaxRows() - 1, 1).setNumberFormat("@");

  const logWidths = [165, 220, 110, 110, 95, 440];
  logWidths.forEach((w, i) => logs.setColumnWidth(i + 1, w));

  return "Sheets initialized successfully (existing Sheet1 preserved untouched).";
}

/* =====================================================================
 * WEB APP ENTRY POINTS
 * ===================================================================== */

function doGet() {
  return jsonResponse_({
    status: "ok",
    service: "Portfolio Contact Management API",
    message: "Endpoint is active. Submit enquiries via POST.",
  });
}

function doPost(e) {
  const cfg = getConfig_();
  const params = (e && e.parameter) || {};

  // 1. Silent honeypot anti-spam trap (never stores or notifies)
  if (String(params.website || "").trim() !== "") {
    return jsonResponse_({ status: "ignored" });
  }

  // 2. Parse and validate submission fields (strict Submission ID format)
  const parsed = parseAndValidate_(params);
  if (!parsed.valid) {
    return jsonResponse_({
      status: "error",
      message: parsed.error,
    });
  }

  const data = parsed.data;
  const timestamp = Utilities.formatDate(new Date(), cfg.timezone, "yyyy-MM-dd HH:mm:ss");
  const contentHash = buildContentHash_(data);

  // 3. Acquire lock to guarantee atomic rate limiting and exact-once storage
  const lock = LockService.getScriptLock();
  let lockAcquired = false;
  let savedRow = -1;

  try {
    lockAcquired = lock.tryLock(15000);
    if (!lockAcquired) {
      return jsonResponse_({
        status: "error",
        message: "Server is busy processing another request. Please try again.",
      });
    }

    const cache = CacheService.getScriptCache();

    // 3a. Server-side rate limiting (protects Sheets + Gmail + WhatsApp quotas)
    const rateCheck = checkAndRecordRateLimit_(cache, data.email, cfg);
    if (!rateCheck.allowed) {
      return jsonResponse_({
        status: "error",
        message: rateCheck.reason,
      });
    }

    const idCacheKey = "sub_id_" + data.submissionId;
    const hashCacheKey = "sub_hash_" + contentHash;

    // 3b. Fast duplicate check via CacheService
    if (cache.get(idCacheKey) || cache.get(hashCacheKey)) {
      return jsonResponse_({
        status: "duplicate",
        message: "This enquiry has already been recorded.",
      });
    }

    const ss = getSpreadsheet_(cfg);
    let sheet = ss.getSheetByName(cfg.sheetName);
    if (!sheet) {
      setupSheets();
      sheet = ss.getSheetByName(cfg.sheetName);
    }

    // 3c. Authoritative duplicate check against Submission ID column (Col H = 8)
    if (submissionIdExists_(sheet, data.submissionId)) {
      cache.put(idCacheKey, "1", DEDUPE_CACHE_TTL_SECONDS);
      return jsonResponse_({
        status: "duplicate",
        message: "This enquiry has already been recorded.",
      });
    }

    // 3d. Write enquiry ONCE as plain text where needed, with default status "New"
    const nextRow = Math.max(sheet.getLastRow() + 1, 2);
    if (nextRow > sheet.getMaxRows()) {
      sheet.insertRowAfter(sheet.getMaxRows());
    }

    // Ensure Phone Number (col 4) and Submission ID (col 8) cells are plain text BEFORE writing
    sheet.getRange(nextRow, 4).setNumberFormat("@");
    sheet.getRange(nextRow, 8).setNumberFormat("@");

    sheet.getRange(nextRow, 1, 1, ENQUIRIES_HEADERS.length).setValues([[
      timestamp,
      sanitizeForSheet_(data.name),
      sanitizeForSheet_(data.email),
      sanitizeForSheet_(data.phone),
      sanitizeForSheet_(data.subject),
      sanitizeForSheet_(data.message),
      "New",
      sanitizeForSheet_(data.submissionId),
      "Pending",
      "Pending",
      "",
    ]]);

    // Ensure Enquiry Status dropdown covers newly appended row
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUS_OPTIONS, true)
      .setAllowInvalid(false)
      .build();
    sheet.getRange(nextRow, 7).setDataValidation(statusRule);

    savedRow = nextRow;
    SpreadsheetApp.flush();

    // Mark in cache only after confirmed row write
    cache.put(idCacheKey, "1", DEDUPE_CACHE_TTL_SECONDS);
    cache.put(hashCacheKey, "1", CONTENT_DEDUPE_TTL_SECONDS);
  } catch (storageError) {
    console.error("Storage error:", storageError);
    return jsonResponse_({
      status: "error",
      message: "Unable to save your enquiry right now. Please try again.",
    });
  } finally {
    if (lockAcquired) {
      lock.releaseLock();
    }
  }

  // 4. Dispatch notifications independently AFTER confirmed storage.
  //    Acceptance by MailApp or Meta Cloud API does NOT guarantee end-user delivery.
  const emailResult = sendGmailNotification_(cfg, data, timestamp);
  const whatsappResult = sendWhatsAppNotification_(cfg, data, timestamp);

  // 5. Persist notification statuses & separate audit logs (lock-guarded)
  updateNotificationResults_(cfg, savedRow, data.submissionId, timestamp, emailResult, whatsappResult);

  return jsonResponse_({
    status: "success",
    message: "Enquiry saved successfully.",
    submissionId: data.submissionId,
    notifications: {
      email: emailResult.status.toLowerCase(),    // "accepted" | "failed" | "skipped"
      whatsapp: whatsappResult.status.toLowerCase(), // "accepted" | "failed" | "skipped"
    },
  });
}

/* =====================================================================
 * RATE LIMITING (CacheService, atomic under ScriptLock)
 * ===================================================================== */

function checkAndRecordRateLimit_(cache, email, cfg) {
  const globalKey = "rl_global_min";
  const emailHash = sha256Hex_(String(email || "").toLowerCase()).slice(0, 24);
  const emailKey = "rl_email_hr_" + emailHash;

  const globalCount = parseInt(cache.get(globalKey) || "0", 10);
  if (globalCount >= cfg.rateLimitGlobalPerMin) {
    return {
      allowed: false,
      reason: "Too many enquiries received right now. Please wait a minute and try again.",
    };
  }

  const emailCount = parseInt(cache.get(emailKey) || "0", 10);
  if (emailCount >= cfg.rateLimitEmailPerHour) {
    return {
      allowed: false,
      reason: "Submission limit reached for this email address. Please try again later.",
    };
  }

  cache.put(globalKey, String(globalCount + 1), 60);
  cache.put(emailKey, String(emailCount + 1), 3600);
  return { allowed: true };
}

/* =====================================================================
 * VALIDATION & SANITIZATION
 * ===================================================================== */

function parseAndValidate_(params) {
  const name = String(params.name || "").trim();
  const email = String(params.email || "").trim();
  const phone = String(params.phone || "").trim();
  const subject = String(params.subject || "").trim();
  const message = String(params.message || "").trim();
  const rawSubId = String(params.submissionId || "").trim();

  // Backward compatibility if a legacy client only sends `contact`
  const resolvedEmail = email || extractLegacyEmail_(String(params.contact || "").trim());

  if (!name || name.length > LIMITS.name) {
    return { valid: false, error: "Valid full name is required." };
  }
  if (!resolvedEmail || resolvedEmail.length > LIMITS.email || !EMAIL_REGEX.test(resolvedEmail)) {
    return { valid: false, error: "Valid email address is required." };
  }
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!PHONE_CHARS_REGEX.test(phone) || digits.length < 7 || digits.length > 15 || phone.length > LIMITS.phone) {
      return { valid: false, error: "Phone number format is invalid." };
    }
  }
  if (!subject || subject.length > LIMITS.subject) {
    return { valid: false, error: "Valid subject is required." };
  }
  if (!message || message.length > LIMITS.message) {
    return { valid: false, error: "Valid message is required." };
  }

  // Strictly validate provided Submission IDs (no silent truncation)
  let submissionId = "";
  if (rawSubId) {
    if (!SUBMISSION_ID_REGEX.test(rawSubId)) {
      return {
        valid: false,
        error: "Invalid submission ID format (use 8–100 alphanumeric, hyphen, or underscore characters).",
      };
    }
    submissionId = rawSubId;
  } else {
    submissionId = Utilities.getUuid();
  }

  return {
    valid: true,
    data: { submissionId, name, email: resolvedEmail, phone, subject, message },
  };
}

function extractLegacyEmail_(contact) {
  const firstPart = contact.split("|")[0].trim();
  return EMAIL_REGEX.test(firstPart) ? firstPart : "";
}

function sha256Hex_(input) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input, Utilities.Charset.UTF_8);
  return digest.map((b) => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}

function buildContentHash_(data) {
  return sha256Hex_(
    [
      data.name.toLowerCase(),
      data.email.toLowerCase(),
      data.phone,
      data.subject.toLowerCase(),
      data.message,
    ].join("||")
  );
}

function submissionIdExists_(sheet, submissionId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  const colValues = sheet.getRange(2, 8, lastRow - 1, 1).getValues();
  for (let i = colValues.length - 1; i >= 0; i--) {
    if (String(colValues[i][0]).trim() === submissionId) {
      return true;
    }
  }
  return false;
}

/**
 * Prevents spreadsheet formula injection across Google Sheets & CSV/Excel exports.
 * Guards against leading =, +, -, @, tab (\t), CR (\r), LF (\n),
 * and leading whitespace followed by formula trigger characters.
 */
function sanitizeForSheet_(value) {
  const str = String(value || "");
  if (/^[=+\-@\t\r\n]/.test(str) || /^\s+[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Meta Cloud API template parameters cannot contain newlines, tabs, or >4 consecutive spaces */
function sanitizeTemplateParam_(value, maxLen) {
  const cleaned = String(value || "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!cleaned) return "Not provided";
  return cleaned.length > maxLen ? cleaned.slice(0, maxLen - 3) + "..." : cleaned;
}

/* =====================================================================
 * GMAIL NOTIFICATION (MailApp + Professional HTML Template)
 * Note: Returning without error confirms MailApp acceptance, not inbox delivery.
 * ===================================================================== */

function sendGmailNotification_(cfg, data, timestamp) {
  if (!cfg.adminEmail || !EMAIL_REGEX.test(cfg.adminEmail)) {
    return {
      status: "Skipped",
      httpCode: "",
      details: "ADMIN_EMAIL is not configured in Script Properties.",
    };
  }

  try {
    const emailSubject = `[Portfolio Enquiry] ${data.subject} — ${data.name}`;
    const phoneDisplay = data.phone || "Not provided";

    const plainBody = [
      `New enquiry received from ${cfg.portfolioName}`,
      `--------------------------------------------------`,
      `Status:      New`,
      `Timestamp:   ${timestamp} (${cfg.timezone})`,
      `Full Name:   ${data.name}`,
      `Email:       ${data.email}`,
      `Phone:       ${phoneDisplay}`,
      `Subject:     ${data.subject}`,
      `Submission:  ${data.submissionId}`,
      ``,
      `Message:`,
      data.message,
      ``,
      `Reply directly to this email to respond to ${data.name}.`,
    ].join("\n");

    const htmlBody = buildGmailHtmlTemplate_(cfg, data, timestamp);

    MailApp.sendEmail({
      to: cfg.adminEmail,
      subject: emailSubject,
      body: plainBody,
      htmlBody: htmlBody,
      replyTo: data.email,
      name: cfg.portfolioName,
    });

    return {
      status: "Accepted",
      httpCode: "200",
      details: `Accepted by MailApp for ${cfg.adminEmail} (Reply-To: ${data.email}). Acceptance does not guarantee inbox delivery.`,
    };
  } catch (err) {
    console.error("Gmail notification failed:", err);
    return {
      status: "Failed",
      httpCode: "ERR",
      details: String(err && err.message ? err.message : err).slice(0, 450),
    };
  }
}

function buildGmailHtmlTemplate_(cfg, data, timestamp) {
  const escName = escapeHtml_(data.name);
  const escEmail = escapeHtml_(data.email);
  const escPhone = escapeHtml_(data.phone || "Not provided");
  const escSubject = escapeHtml_(data.subject);
  const escMessage = escapeHtml_(data.message).replace(/\r?\n/g, "<br>");
  const escTimestamp = escapeHtml_(timestamp);
  const escTz = escapeHtml_(cfg.timezone);
  const escSubId = escapeHtml_(data.submissionId);
  const escPortfolio = escapeHtml_(cfg.portfolioName);

  const phoneDigits = (data.phone || "").replace(/\D/g, "");
  const whatsappReplyBtn = phoneDigits.length >= 7
    ? `<a href="https://wa.me/${phoneDigits}" style="display:inline-block;margin-left:10px;padding:10px 18px;border-radius:8px;background:#0f172a;border:1px solid #22d3ee;color:#22d3ee;text-decoration:none;font-size:13px;font-weight:600;">Chat on WhatsApp</a>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>New Portfolio Enquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#020617;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#e5e7eb;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#020617;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#0b1222;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;background:linear-gradient(135deg,#022c22 0%,#0f172a 100%);border-bottom:1px solid #1e293b;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#22d3ee;">${escPortfolio}</p>
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#f8fafc;letter-spacing:-0.3px;">New Contact Enquiry</h1>
              <p style="margin:8px 0 0;">
                <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(34,211,238,0.14);border:1px solid rgba(34,211,238,0.35);color:#22d3ee;font-size:11px;font-weight:700;letter-spacing:0.4px;">STATUS: NEW</span>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 12px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:9px 0;width:130px;color:#94a3b8;font-weight:600;vertical-align:top;border-bottom:1px solid #1e293b;">Full Name</td>
                  <td style="padding:9px 0;color:#f8fafc;font-weight:600;border-bottom:1px solid #1e293b;">${escName}</td>
                </tr>
                <tr>
                  <td style="padding:9px 0;color:#94a3b8;font-weight:600;vertical-align:top;border-bottom:1px solid #1e293b;">Email Address</td>
                  <td style="padding:9px 0;border-bottom:1px solid #1e293b;"><a href="mailto:${escEmail}" style="color:#38bdf8;text-decoration:none;">${escEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:9px 0;color:#94a3b8;font-weight:600;vertical-align:top;border-bottom:1px solid #1e293b;">Phone Number</td>
                  <td style="padding:9px 0;color:#e2e8f0;border-bottom:1px solid #1e293b;">${escPhone}</td>
                </tr>
                <tr>
                  <td style="padding:9px 0;color:#94a3b8;font-weight:600;vertical-align:top;border-bottom:1px solid #1e293b;">Subject</td>
                  <td style="padding:9px 0;color:#f8fafc;font-weight:600;border-bottom:1px solid #1e293b;">${escSubject}</td>
                </tr>
                <tr>
                  <td style="padding:9px 0;color:#94a3b8;font-weight:600;vertical-align:top;">Submitted At</td>
                  <td style="padding:9px 0;color:#cbd5e1;">${escTimestamp} (${escTz})</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 28px 20px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#22d3ee;">Message</p>
              <div style="padding:16px;border-radius:12px;background-color:#020617;border:1px solid #1e293b;color:#e2e8f0;font-size:14px;line-height:1.6;">
                ${escMessage}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 24px;">
              <a href="mailto:${escEmail}?subject=Re%3A%20${encodeURIComponent(data.subject)}" style="display:inline-block;padding:10px 20px;border-radius:8px;background:linear-gradient(120deg,#22d3ee,#3b82f6);color:#020617;text-decoration:none;font-size:13px;font-weight:700;">Reply via Email</a>
              ${whatsappReplyBtn}
            </td>
          </tr>
          <tr>
            <td style="padding:14px 28px;background-color:#060c18;border-top:1px solid #1e293b;font-size:11px;color:#64748b;">
              Tip: Hitting Reply in Gmail responds directly to <strong>${escEmail}</strong>.<br>
              Reference ID: <span style="color:#94a3b8;">${escSubId}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/* =====================================================================
 * OFFICIAL META WHATSAPP CLOUD API NOTIFICATION (Approved Template)
 * Default Graph API version: v27.0 (released Nov 4, 2026)
 * Note: HTTP 2xx confirms API acceptance/queuing, NOT final device delivery.
 *       Confirmed delivery status requires asynchronous Meta webhooks.
 * ===================================================================== */

function sendWhatsAppNotification_(cfg, data, timestamp) {
  if (!cfg.whatsappEnabled) {
    return {
      status: "Skipped",
      httpCode: "",
      details: "WhatsApp notifications disabled (WHATSAPP_ENABLED != true).",
    };
  }

  if (!GRAPH_API_VERSION_REGEX.test(cfg.whatsappApiVersion)) {
    return {
      status: "Failed",
      httpCode: "CFG",
      details: `Invalid WHATSAPP_API_VERSION "${cfg.whatsappApiVersion}". Expected format like "v27.0".`,
    };
  }

  if (
    !cfg.whatsappPhoneNumberId ||
    !cfg.whatsappAccessToken ||
    !cfg.whatsappRecipientNumber ||
    !cfg.whatsappTemplateName
  ) {
    return {
      status: "Skipped",
      httpCode: "",
      details: "Missing one or more required WHATSAPP_* Script Properties.",
    };
  }

  const endpoint =
    `https://graph.facebook.com/${cfg.whatsappApiVersion}/${cfg.whatsappPhoneNumberId}/messages`;

  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: cfg.whatsappRecipientNumber,
    type: "template",
    template: {
      name: cfg.whatsappTemplateName,
      language: { code: cfg.whatsappTemplateLang },
      components: [
        {
          type: "body",
          parameters: [
            { type: "text", text: sanitizeTemplateParam_(data.name, 80) },
            { type: "text", text: sanitizeTemplateParam_(data.email, 120) },
            { type: "text", text: sanitizeTemplateParam_(data.phone || "Not provided", 30) },
            { type: "text", text: sanitizeTemplateParam_(data.subject, 120) },
            { type: "text", text: sanitizeTemplateParam_(`${timestamp} ${cfg.timezone}`, 45) },
          ],
        },
      ],
    },
  };

  try {
    const response = UrlFetchApp.fetch(endpoint, {
      method: "post",
      contentType: "application/json",
      headers: {
        Authorization: `Bearer ${cfg.whatsappAccessToken}`,
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    });

    const httpCode = response.getResponseCode();
    const rawBody = response.getContentText() || "";

    if (httpCode >= 200 && httpCode < 300) {
      let msgId = "";
      try {
        const parsed = JSON.parse(rawBody);
        msgId = (parsed.messages && parsed.messages[0] && parsed.messages[0].id) || "";
      } catch (_) {
        msgId = "";
      }
      return {
        status: "Accepted",
        httpCode: String(httpCode),
        details: msgId
          ? `Accepted by Meta Cloud API (id: ${msgId}). Final delivery requires webhook status confirmation.`
          : "Accepted by Meta Cloud API. Final delivery requires webhook status confirmation.",
      };
    }

    // Never log access token; store concise Meta API error message
    return {
      status: "Failed",
      httpCode: String(httpCode),
      details: rawBody.slice(0, 450),
    };
  } catch (err) {
    console.error("WhatsApp notification failed:", err);
    return {
      status: "Failed",
      httpCode: "ERR",
      details: String(err && err.message ? err.message : err).slice(0, 450),
    };
  }
}

/* =====================================================================
 * NOTIFICATION STATUS & SEPARATE LOG WRITER (Strictly Lock-Guarded)
 * ===================================================================== */

function updateNotificationResults_(cfg, savedRow, submissionId, timestamp, emailRes, waRes) {
  const lock = LockService.getScriptLock();
  let acquired = false;

  try {
    acquired = lock.tryLock(10000);
    if (!acquired) {
      // Never write to the spreadsheet without holding the script lock
      console.warn(
        `Skipped notification status update for ${submissionId}: could not acquire script lock.`
      );
      return false;
    }

    const ss = getSpreadsheet_(cfg);
    const sheet = ss.getSheetByName(cfg.sheetName);

    if (sheet && savedRow >= 2) {
      const notes = [];
      if (emailRes.status === "Failed") notes.push(`Gmail: ${emailRes.details}`);
      if (waRes.status === "Failed") notes.push(`WhatsApp: ${waRes.details}`);

      // Verify row matches Submission ID before updating columns I–K (9–11)
      let targetRow = savedRow;
      if (
        targetRow > sheet.getLastRow() ||
        String(sheet.getRange(targetRow, 8).getValue()).trim() !== submissionId
      ) {
        const lastRow = sheet.getLastRow();
        if (lastRow >= 2) {
          const ids = sheet.getRange(2, 8, lastRow - 1, 1).getValues();
          targetRow = -1;
          for (let i = ids.length - 1; i >= 0; i--) {
            if (String(ids[i][0]).trim() === submissionId) {
              targetRow = i + 2;
              break;
            }
          }
        }
      }

      if (targetRow >= 2) {
        sheet
          .getRange(targetRow, 9, 1, 3)
          .setValues([[emailRes.status, waRes.status, sanitizeForSheet_(notes.join(" | ").slice(0, 500))]]);
      }
    }

    const logSheet = ss.getSheetByName(cfg.logSheetName);
    if (logSheet) {
      const logStartRow = Math.max(logSheet.getLastRow() + 1, 2);
      if (logStartRow + 1 > logSheet.getMaxRows()) {
        logSheet.insertRowsAfter(logSheet.getMaxRows(), 2);
      }
      logSheet.getRange(logStartRow, 2, 2, 1).setNumberFormat("@");
      logSheet.getRange(logStartRow, 1, 2, LOG_HEADERS.length).setValues([
        [
          timestamp,
          sanitizeForSheet_(submissionId),
          "Gmail",
          emailRes.status,
          emailRes.httpCode,
          sanitizeForSheet_(emailRes.details),
        ],
        [
          timestamp,
          sanitizeForSheet_(submissionId),
          "WhatsApp",
          waRes.status,
          waRes.httpCode,
          sanitizeForSheet_(waRes.details),
        ],
      ]);
    }
    return true;
  } catch (logErr) {
    console.error("Failed to record notification logs:", logErr);
    return false;
  } finally {
    if (acquired) {
      lock.releaseLock();
    }
  }
}

/* =====================================================================
 * MANUAL TEST HELPERS (Run directly inside Apps Script editor)
 * ===================================================================== */

function testGmailNotification() {
  const cfg = getConfig_();
  const timestamp = Utilities.formatDate(new Date(), cfg.timezone, "yyyy-MM-dd HH:mm:ss");
  const sample = {
    submissionId: "manual-test-gmail-" + Date.now(),
    name: "Test Visitor",
    email: cfg.adminEmail || "test@example.com",
    phone: "+91 98765 43210",
    subject: "Manual Gmail Template Verification",
    message: "This is a test enquiry triggered manually from the Apps Script editor.\nLine breaks are preserved cleanly.",
  };
  const res = sendGmailNotification_(cfg, sample, timestamp);
  console.log("Gmail test result:", JSON.stringify(res));
}

function testWhatsAppNotification() {
  const cfg = getConfig_();
  const timestamp = Utilities.formatDate(new Date(), cfg.timezone, "yyyy-MM-dd HH:mm:ss");
  const sample = {
    submissionId: "manual-test-wa-" + Date.now(),
    name: "Test Visitor",
    email: "test@example.com",
    phone: "+91 98765 43210",
    subject: "Manual WhatsApp Cloud API Test",
    message: "Manual template notification check.",
  };
  const res = sendWhatsAppNotification_(cfg, sample, timestamp);
  console.log("WhatsApp test result:", JSON.stringify(res));
}

/* =====================================================================
 * RESPONSE HELPER
 * ===================================================================== */

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
