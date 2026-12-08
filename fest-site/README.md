# Culfest 2026 Website: Setup Guide (100% free)

**How it works:** Event (e.g. "DANCE - Western Group Dance") → name, department code, mobile, email → **6-digit code emailed** → verified → QR pass on screen **and emailed**. Volunteers scan it on `admin.html`.

| File | What it is | Upload to GitHub? |
|---|---|---|
| `index.html` | The fest website | ✅ yes |
| `admin.html` | Scanner + dashboard | ✅ yes |
| `config.js` | **Everything you edit**: name, colours, venues, categories, events, photos | ✅ yes |
| `images/` | Logos + collage photos | ✅ yes |
| `Code.gs` | Backend for Google Apps Script | ❌ **NEVER** (contains your admin PIN) |

---

## ⚠️ Important: use your COLLEGE Google account
Emails (codes + passes) are sent **from the Google account that owns the Apps Script**.
- **College account that opens in Gmail** (Google Workspace): **1,500 emails/day** ✅
- Personal @gmail.com: only **100 emails/day** ❌ (too few for a fest)

Each registration uses about **2 emails** (code + pass), so you can handle roughly **700 new registrations a day**. Registering for more events within 6 hours doesn't need a new code.

Your current Sheet was made with your personal account, so make a fresh one with the college account:

## STEP 1: Backend (10 min)
1. Log in to Google with your **college email** (use an Incognito window if you're logged into several accounts).
2. Go to sheets.google.com → create a blank sheet named *Culfest Registrations*.
3. **Extensions → Apps Script** → delete the sample code → paste all of `Code.gs`.
4. At the top, change **`ADMIN_PIN`** and check `WEBSITE_URL`.
5. Choose `setup` → **Run** → allow permissions. (If it says "Google hasn't verified this app": **Advanced → Go to project → Allow**.) The log shows which email it sends from and how many emails you have left today.
6. Optional: put your personal email in `testEmail()` → Run → check that the code email arrives.
7. **Deploy → New deployment →** ⚙️ **Web app** → Execute as **Me** → Who has access **Anyone** → **Deploy** → copy the URL (ends in `/exec`).

> If your college blocks "Anyone" access for web apps, ask your college IT/Google admin to allow it, or tell me and we'll work around it.

## STEP 2: Website (5 min)
1. In `config.js`, paste the new URL into `API_URL`, and fill in college name, contact, **department codes (`DEPARTMENTS`), the 5 venues, and each event's venue + time**. All 27 events are already filled in.
2. Add 4–8 fest photos to `images/` (shrink them at tinypng.com) and list them in `COLLAGE_PHOTOS`.
3. On GitHub, open your repo → **Add file → Upload files** → drag in `index.html`, `admin.html`, `config.js`, `images` → **Commit**.

## STEP 3: Test
- [ ] Register yourself → code arrives by email → pass shows on screen and arrives by email
- [ ] Register for a second event straight after: no new code needed
- [ ] New phone/incognito: "My Pass" → email → code → passes appear
- [ ] Admin: scan → green; scan again → orange; random QR → red
- [ ] Delete your test rows from the sheet

## Good to know
- **Codes going to spam?** Tell students to check Spam/Promotions. Codes expire after 10 minutes, and each email can request 4 codes per hour.
- **Daily email limit reached?** New sign-ups pause with a "try again tomorrow" message, so nothing breaks. Passes already issued still work. The admin dashboard shows "emails left today".
- **Student lost their pass?** "My Pass" on the website, or the admin dashboard → search name → **Resend** pass email.
- After ANY change to `Code.gs`: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** (keeps the same URL).
