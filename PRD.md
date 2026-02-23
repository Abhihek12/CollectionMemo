# Product Requirements Document (PRD)
## A. K. Trans — Collection Memo Web App

**Version:** 1.0  
**Date:** February 2026  
**Owner:** A. K. Trans

---

## 1. Overview

A lightweight, browser-based web application that allows A. K. Trans staff to fill in a digital Collection Memo form, preview it as it would appear on the official letterhead, and download it as a PDF or JPEG image for sharing with clients.

---

## 2. Problem Statement

Currently, collection memos are filled manually on printed letterheads, leading to:
- Illegible handwriting
- Errors in calculations
- Difficulty sharing digitally (WhatsApp, email)
- No record keeping of memos issued

---

## 3. Goals & Success Metrics

| Goal | Metric |
|------|--------|
| Reduce memo creation time | < 2 minutes to create & download |
| Digital shareability | One-tap download as JPEG for WhatsApp |
| Zero backend cost | 100% static, deployable on Netlify free tier |
| Mobile-first | Works on Android Chrome (primary device of transport staff) |

---

## 4. Users

- **Primary:** A. K. Trans office staff / owner creating memos
- **Secondary:** Clients receiving the memo (view only, via shared image/PDF)

---

## 5. Features

### 5.1 Core Features (MVP)
| # | Feature | Priority |
|---|---------|----------|
| F1 | Fillable form matching all fields in the official memo | P0 |
| F2 | Live preview of the completed memo | P0 |
| F3 | Download as PDF | P0 |
| F4 | Download as JPEG image | P0 |
| F5 | Responsive design (mobile + desktop) | P0 |
| F6 | Pre-filled company details (static) | P0 |

### 5.2 Nice-to-Have (Post-MVP)
| # | Feature | Priority |
|---|---------|----------|
| N1 | Auto-calculate Balance = Freight − Advance | P1 |
| N2 | Memo numbering / serial number | P1 |
| N3 | Save draft to localStorage | P2 |
| N4 | Print directly | P2 |

---

## 6. Form Fields

| Field | Type | Required |
|-------|------|----------|
| Date | Date picker | Yes |
| M/s (Company Name) | Text | Yes |
| Att. Mr. (Contact Person) | Text | No |
| Vehicle No. | Text | Yes |
| Despatched To (Destination) | Text | Yes |
| From | Text | Yes |
| To | Text | Yes |
| Weight | Text | No |
| Rate | Text | No |
| Freight | Number | Yes |
| Advance | Number | No |
| Balance | Number (auto-calc) | Auto |
| Payable At | Text | No |
| Extra Height & Length | Text | No |

---

## 7. Non-Functional Requirements

- **Performance:** Page load < 2s on 4G
- **Compatibility:** Chrome Android 90+, Safari iOS 14+, Chrome Desktop
- **Hosting:** Netlify Free Tier (static files only)
- **No dependencies on paid APIs or backends**
- **Offline capable** (no network calls after initial load)

---

## 8. Out of Scope

- User authentication
- Database / cloud storage
- Multi-user collaboration
- Invoice generation or GST calculation

---

## 9. Timeline

| Phase | Duration |
|-------|----------|
| Development (HTML/CSS/JS) | 1 day |
| Testing on mobile | 0.5 day |
| Netlify Deployment | 0.5 day |

