# Government benchmark

Checked signed out on 17 December 2026, same task where possible ("data analyst" near Dallas). Private job boards are out of scope by design. Every row is a verified observation unless marked otherwise.

| Site | Who runs it, on what | Search without signing in | Shareable search link | Salary on results | Images (our check) | Worth borrowing | Weak spot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WorkInTexas | TWC, Geographic Solutions Virtual OneStop v25 | Yes, as guest | No: session links, bookmarks blocked | Often "Salary Confidential" | 13 of 19 failed at 9:52 AM CT, all loaded by 10:30 AM CT | Voice search; labor market charts with text descriptions | See audit findings F1 to F9 |
| CalJOBS | California, same Virtual OneStop v25 | Not tested past home page | Not tested | Not tested | 17 of 17 loaded | Plain "Keywords" and "Location" hints | Full-page human check shown to a cloud browser |
| USAJOBS | U.S. Office of Personnel Management | Yes | Yes, keyword and place in the link | Yes, pay and grade on every card | 6 of 6 loaded (home) | One row of filter buttons; who-can-apply tag per card; job alert on results; official-site banner | 5 results; first was "Medical Records Administration Specialist" |
| CareerOneStop | U.S. Department of Labor | Yes | Yes | Not checked | 11 of 11 loaded | 1,246 results, clear sort options | Results line reads "jobs found by  for data analyst" (name missing); survey title is the first heading |
| Connecting Colorado | Colorado CDLE: accounts on OneFlow (Empyra), job search on Eightfold Career Hub | Yes, 155,996 open jobs | Share button per job | Minimum and maximum salary fields | Loaded | Search split from account system; apprenticeship, tipped and H-2A filters; "Customize resume for this job"; SSN notice for claimants shown up front | Count printed "155996"; empty top heading; default list is statewide |

## Patterns to carry into the redesign (recommendations)
1. Search first, account later.
2. Every search and job gets a plain link that can be bookmarked or texted.
3. Pay on the card, or "Pay not listed" in plain words.
4. One row of filters that open in place.
5. Explain why an SSN is needed before sign-up starts.

## Not covered yet
Other Virtual OneStop states, other state portals, and each site's sign-up flow.

## Note on F1 (images)
Image failures on WorkInTexas are intermittent. Requests to `Image.ashx` returned a 403 from the site's firewall at 9:52 to 9:54 AM CT and loaded normally by 10:30 AM CT (E08). The cause of the failures is not confirmed.

Screenshots: `competitors/C01` to `C03`.
