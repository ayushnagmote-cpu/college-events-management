# COLLEGE EVENTS MANAGEMENT SYSTEM (CAMPUS PULSE) 🎓🏛️
### Comprehensive Project Documentation & Technical Architecture Report
**Platform Name:** CAMPUS PULSE &mdash; Centralized College Events Management System  
**Prepared for:** Academic Capstone Project Submission & Viva Practical Examination  
**Institution:** Shri Sant Gajanan Maharaj College of Engineering (SSGMCE) & Affiliated Colleges  

---

## 1. Executive Summary & Abstract
College events play a crucial role in student engagement, skill development, and overall campus life. However, coordinating events through fragmented WhatsApp groups, physical notice boards, and paper-based registrations leads to missed deadlines, scheduling conflicts, and data loss.

**CAMPUS PULSE** is a production-ready, centralized web platform engineered to streamline the entire event lifecycle:
1. **Event Scheduling & Promotion:** Comprehensive catalog across Technical, Cultural, Sports, Workshop, and Seminar categories.
2. **One-Click Online Registration:** Supports both individual and team registrations with instant digital confirmation.
3. **Smart Digital E-Pass with QR Code:** Tamper-proof admission ticket with high-resolution QR verification code.
4. **Live Participation Tracking & Gate Scanner:** Rapid gate check-in using QR code scanner simulator or manual roll-number lookups.
5. **Real-time Announcements & Notice Board:** Instant broadcasts for venue changes, schedule adjustments, and results.
6. **Verifiable Certificates of Participation:** Automated generation of formal academic certificates with unique IDs and QR verification.

---

## 2. Problem Statement vs. Solution Delivered

| Traditional Manual System | CAMPUS PULSE Centralized Solution |
| :--- | :--- |
| Paper notices pasted on department bulletin boards often missed by students | Centralized online portal accessible 24/7 with real-time urgency tags (`[URGENT]`, `[SCHEDULE UPDATE]`) |
| Double-booking of auditoriums, seminar halls, and computer labs | Centralized event schedule calendar with venue conflict prevention |
| Google Forms / Excel sheets resulting in duplicate or unverified entries | Structured registration form with validation, seat capacity tracking, and status management |
| Manual paper attendance sheets at venue doors causing long queues | Digital QR scanner and rapid roll-number check-in recording timestamps |
| Weeks of delay in issuing paper participation certificates | Instant generation and printing of gold-seal digital certificates with QR authenticity checks |

---

## 3. Implementation of the 5 Core System Modules (Mapped to Project Report Section 6)

### Module 1: Student Module
- **Event Discovery:** Filter events by category (Technical, Cultural, Sports, Workshops, Seminars, Competitions) and Department (CSE, IT, EXTC, EE, MECH, MBA).
- **Event Details & Rules:** View comprehensive agenda, hour-by-hour itinerary, eligibility criteria, faculty coordinators, and venue landmarks.
- **Online Registration:** Input student details, select solo or team participation (2-4 members with team name), agree to code of conduct, and receive instant registration confirmation with celebratory visual effects.
- **Digital E-Pass:** Generates a boarding pass ticket with student details, barcode, QR code, and print/PDF download capability.
- **My Passes & Certificates:** Dedicated student portal listing all registered events, status badges, and download links for verified certificates.

### Module 2: Event Organizer Module
- **Event Creator:** Interactive modal to publish new events with category, department, date, time, venue, capacity, coordinators, and guidelines.
- **Registration Management:** Central table displaying all student applicants with live search, event filtering, status switcher (`Confirmed`, `Pending`, `Waitlist`), and 1-click attendance toggle.
- **CSV Data Export:** One-click export of complete student registration records into Microsoft Excel / CSV format.
- **Announcement Publisher:** Broadcast targeted notices directly to the campus notice board and top ticker.

### Module 3: Event Management Module
- **Interactive Schedule Calendar:** Monthly calendar view (March, April, May 2026) showcasing event dates, day badges, and direct registration links.
- **Capacity & Seat Counters:** Real-time visual progress bars indicating seats filled vs. remaining spots to prevent venue overcrowding.

### Module 4: Announcements & Updates Module
- **Live Broadcast Ticker:** High-priority animated marquee alert across the top of the portal.
- **Categorized Notice Feed:** Filter notices by priority tag:
  - 🔴 `[URGENT]` &mdash; Problem statements, gate reporting times
  - 🟡 `[SCHEDULE UPDATE]` &mdash; Venue shifts and rehearsal timings
  - 🟢 `[RESULTS & AWARDS]` &mdash; Winner announcements
  - 🔵 `[GENERAL]` &mdash; Rules and general instructions

### Module 5: Participation Tracking Module
- **Live Check-In Scanner:** Viewfinder simulator with laser animation, 1-click test scan buttons for demo students (`23CS101`, `22IT204`, `21ME305`, `23EE108`), and manual roll-number input.
- **Real-time Feedback Card:** Displays student name, roll number, department, event title, and exact check-in timestamp.
- **Live Attendance KPI:** Automatically computes total registered, present, absent, and percentage turnout rate with animated progress bar.
- **Recent Check-Ins Log:** Real-time activity feed showing the latest students verified at the venue gate.

---

## 4. Execution of the 6-Step Working Flow (Mapped to Project Report Section 7)

```
[Step 1: Organizer Creates Event] 
        ↓
[Step 2: Students View Event Details & Calendar]
        ↓
[Step 3: Students Complete Online Registration & Receive Digital Pass]
        ↓
[Step 4: Organizer Manages Registrations & Exports CSV]
        ↓
[Step 5: Organizer Broadcasts Announcements & Schedule Updates]
        ↓
[Step 6: Gate Check-in & Live Attendance Verification via QR Scanner]
        ↓
[Outcome: Automated Verifiable Certificate of Participation]
```

---

## 5. Technology Stack & Architecture

- **Frontend Interface:** HTML5, CSS3, JavaScript (ES6+), Tailwind CSS Modern Design System
- **Typography & Icons:** Google Fonts (Outfit, Inter, Plus Jakarta Sans), Font Awesome 6 Pro
- **Visualization:** Chart.js (interactive bar and doughnut charts for department and category analytics)
- **Security & Codes:** QRCode.js for generating cryptographic QR tokens on passes and certificates
- **Data Persistence:** Browser `localStorage` engine with pre-seeded datasets, ensuring offline resilience, zero-configuration startup, and instant demonstration capabilities.
- **Deployment Compatibility:** Runs directly out of the box in Google Chrome, Microsoft Edge, Mozilla Firefox, and Apple Safari with zero server installation required.

---

## 6. How to Run & Demonstrate the Prototype

### Option 1: One-Click Desktop Launch (Fastest)
1. Navigate to:  
   `c:\Users\ROHIT PAWAR\OneDrive\Desktop\CLASS PROJECT\`
2. Double-click **`College_Event_Management_System_App.html`** or **`start_college_event_system.bat`**.
3. The platform opens immediately in your web browser.

### Option 2: Folder Directory
1. Open the folder:  
   `c:\Users\ROHIT PAWAR\OneDrive\Desktop\CLASS PROJECT\College_Event_Management_System\`
2. Double-click **`index.html`**.

### Demonstration Script for Project Viva / Presentation:
1. **Explore Events:** Show the event cards, category filters, and capacity progress bars.
2. **Event Details Modal:** Click "View Details" on *Pursuit 2026* to show the hourly itinerary and guidelines.
3. **Register Student:** Click "Register", select Individual or Team, submit, and watch the confetti burst and digital pass generation.
4. **Digital Pass & QR Code:** Open "My Passes" to show the ticket and click "Print / Save Pass (PDF)".
5. **Organizer Hub:** Switch role to "Organizer" using the top bar. Review the registration table, change a status, and click "Export CSV".
6. **Live Scanner (Step 6):** Open "Live Scanner", click a quick test scan button (`⚡ 23CS101 (Rohit)`), and watch the attendance percentage jump live!
7. **Certificate of Participation:** Return to "My Passes", click "Certificate", and display the formal gold-bordered certificate with official signatures and QR verification.
8. **Verify Certificate:** Click "Verify Cert" in the navigation bar and enter `CERT-PURSUIT-2026-101` to show the academic validation badge.
9. **Viva Report Modal:** Click "Viva Report" to display the objectives, module mapping, and examiner Q&A directly in the application.
