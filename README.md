# Backup: people.iitism.ac.in/~ravi (Prof. Ravi Kumar Gangwar)
Backed up 2026-11-25. All 15 pages of the site are covered. Data is in `data/*.json`.

| File | Contents |
|---|---|
| profile.json | name, bio, stats, links, nav, education, experience, editorial roles, reviewer list, memberships |
| awards.json | awards and honours |
| publications_journals.json | 132 journal papers + book + book chapter |
| publications_conferences.json | 104 conference papers |
| group.json | current members, 15 Ph.D. theses, 25 M.Tech. projects |
| projects_and_facilities.json | 14 sponsored projects, equipment, anechoic chamber, careers |
| talks_workshops_courses_activities.json | 39 invited talks, 8 workshops, 26 courses, professional activities |
| images.json + download_images.sh | image/PDF URLs (images not downloaded here) |

## Caveats (check before publishing the new site)
1. Pages were read through a text-summarising fetch tool, not a raw HTML download. Structured fields were extracted as they appear, but the home-page bio is a condensed rewrite, not original wording.
2. Images are NOT in the backup. Run download_images.sh on your own computer.
3. Source text had garbled spots (shown as "#0056b3"). Fixed by best guess and flagged [VERIFY] in: journals 49, 66, 106; conferences 26, 39, 46.
4. Other [VERIFY] items: journal 40 (duplicate of 19 with different volume); ATMS conference entries 55-58 (year 2017 vs dates 2016); equipment #13 CNC model; M.Tech #1 and #25 are the same title (one Completed, one Ongoing).
5. Home page counts (122+ journals, 95 conferences) differ from the publications page (132, 104).
6. Journal years for entries 3-9 inferred from page order (2024); not printed on the page.
7. Not captured: the CV PDF content, the Media Coverage page (empty placeholder), page layout/CSS.
