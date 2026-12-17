# PRD and KPI framework (draft for review)

Unofficial, independent redesign concept. Not affiliated with or endorsed by the Texas Workforce Commission or Geographic Solutions.

Working draft lives in a shared doc; this file is the repo copy. Flows approved Dec 17 2026: guest search and job view, register on a phone, apply or save from a job page.

## Non-goals
Unemployment claims, employer flows, real accounts or SSNs, any connection to live government systems, replacing the vendor platform.

## Flow 1: Search and view a job as a guest
1. One "What" and one "Where" box with real labels (F3, F4).
2. Clarify location inline only when unclear, no pop-up (F7).
3. Every search and job has a shareable, bookmarkable address (F2).
4. Filters in one row, open in place.
5. Cards show title, employer, place, pay as posted or "Pay not listed", date. Correct hourly math (F5).
6. No match score for guests; occupation from the posting (F6).
7. Works at 320 px with no sideways scroll (F8).
Acceptance: home to job page in 3 taps or fewer on a phone; copied job link opens the same job in a fresh browser.

## Flow 2: Register on a phone
1. One job seeker path; employers get a separate named link.
2. First screen asks for something; legal notices linked and summarized (which must be shown in full: assumption, needs legal check).
3. Steps and an honest time estimate shown up front.
4. One sentence before the SSN field on why it's needed (wording from TWC policy, assumption until verified).
5. Progress saved per step.
6. Field-level errors in words, announced to screen readers.
7. Synthetic data only; nothing is sent.
Acceptance: each step fits one phone screen, all fields labeled, completable by keyboard alone.

## Flow 3: Apply or save from a job page
1. One main action named for what it does.
2. Guests can save on the device; sign-in only for cross-device saving.
3. Sign-in returns to the same job.
4. Pay, schedule, location and how to apply above the description.

## Accessibility and performance
Target WCAG 2.2 AA (legal bar: WCAG 2.1 AA). One H1 per page. axe, keyboard and screen reader checks. Prototype budget: search page under 500 KB first load.

## KPI framework
No baselines exist in this project. Baselines are [add number] until measured or provided by TWC. The prototype cannot prove improvement.

| Flow | KPI | Measure | Baseline | Target |
| --- | --- | --- | --- | --- |
| Search | Time home to first job page (phone) | Moderated test, 5 per persona | [add number] | Set after baseline |
| Search | Share links that open the same job | Scripted check | 0 of tested (F2) | All |
| Search | Cards with correct hourly pay | Audit of 50 cards | [add number] | All |
| Register | Completion rate | Live analytics (TWC) | [add number] | Set after baseline |
| Register | Step where people quit | Live funnel (TWC) | [add number] | Diagnostic |
| Register | Time to finish on a phone | Moderated test | Site estimate 15 min (not measured) | Set after test |
| Apply | Sign-ins returning to same job | Scripted check | [add number] | All |
| All | Serious or critical axe issues per page | axe | [add number] | 0 |
| All | Task success without help | Moderated test | [add number] | Set after baseline |

Guardrails: applications started per visit, help desk contacts about registration.

## Risks
- Rules may require notices and the SSN where they are now.
- Match score may feed staff tools.
- Link blocking may be deliberate; ask the vendor before calling it a defect.
- F1 image failures were intermittent; cause unconfirmed.
