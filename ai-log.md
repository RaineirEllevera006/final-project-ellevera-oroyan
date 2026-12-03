# AI Log

## Entry [1]: December 1, 2026
- **User story:** US2: Categorical Filtering (navigation bar that works on all screen sizes)
- **What I asked:** I asked how to make my navigation bar in HTML and CSS responsive. I then shared my own navbar code and asked for the nav links to turn into a hamburger menu when the screen is squeezed. After that, I reported that clicking the hamburger didn't open the menu and asked why.
- **What the AI suggested:** Claude added a hamburger button to my HTML, hid the nav links inside a `max-width: 900px` media query, and used a small JavaScript click handler to toggle an `open` class that shows or hides the menu. When the menu didn't open, it explained that my script was probably running before the button existed in the page, and suggested wrapping it in `DOMContentLoaded` or loading it with `defer`.
- **What I changed or rejected, and why:**I adjusted the colors to match my own color scheme and kept the hamburger to X animation to make it look smooth.
- **How I tested it:**
  - AC2.1 (navigation bar with clickable links for Home, News, Standings, Schedule, and Results, collapsing into a hamburger menu on small screens):
    - All five links show in a row on a wide screen: [pass]
    - Links collapse into a hamburger below 900px: [pass]
    - Clicking the hamburger opens and closes the menu: [pass]
    - Every link inside the opened menu goes to the right page: [pass]
    - The same navbar and script work on every page (index, news, standings, schedule, results): [pass]
  - Extra check, tested in DevTools device mode or on a real phone: [yes]
  
- **What I learned:** JavaScript that selects elements has to run after those elements exist in the page, so the script goes at the end of the body, loads with `defer`, or waits for `DOMContentLoaded`. Otherwise `querySelector` returns `null` and the click handler never attaches.




## Entry [2]: December 2, 2026
- **User story:** US2: Categorical Filtering (Standings section)
- **What I asked:** I asked Claude how to  fix the driver picture to the left of each driver's name in the standings table. When I added the image, the names got displaced, so I shared my HTML (a `<td>` with an `<img class="driver">` and a `<strong>` name) and my CSS for `.driver`.
- **What the AI suggested:** The AI explained that an inline image sits on the text baseline, which pushes the name down to the bottom of the 40px image. It suggested wrapping the image and name in a `div` with `display: flex` and `align-items: center` (or, as a smaller fix, `vertical-align: middle` on the image), plus `vertical-align: middle` on the table cells.
- **What I changed or rejected, and why:** I added all of Claude's suggestions and fixes to all rows
- **How I tested it:**
  - None of my criteria says that driver's name should have an image beside so consider it as an extra:
    - The driver picture appears to the left of the name: [pass]
    - The name is vertically centered with the picture: [pass]
    - The other columns (position, team, wins, points) line up in the same row: [pass]
    - Pictures stay round and don't squish on a narrow screen: [pass]
    - I checked every driver row, not just the first: [yes]
 
- **What I learned:** Images are inline elements that align to the text baseline by default, so putting one next to text can push the text out of place. Wrapping them in a flex container with `align-items: center` aligns them reliably. I also learned not to put `display: flex` directly on a `<td>`, because it breaks the table cell layout, I also used the same logic to add a logo in the header and it worked.




## Entry [3]: December 3, 2026
- **User story:** US2: Categorical Filtering connected to US1: news page
- **What I asked:** I asked how to make the filter bar on my news page functional using CSS and JS, so that clicking "Racing," "Teams," or "Drivers" only shows the news stories in that category, and "All News" shows everything. I shared my HTML for the filter bar and news cards, plus my `.filter-bar` CSS.
- **What the AI suggested:** claude suggested adding a `data-filter` attribute to each filter link and a `data-category` attribute to each news article. A short JS click handler then reads the selected filter, shows or hides each card with a `hide` class, moves the `active-filter` class to the clicked link, and uses `e.preventDefault()` so the page doesn't jump to the `#` anchor.
- **What I changed or rejected, and why:** I added classes to each news so that when i click a specific category the news that matches it shows up and implemented the suggestions of claude
- **How I tested it:**
  - AC2.2 (filter buttons labeled All News, Racing, Teams, and Drivers; selecting one shows only matching items):
    - "Racing" shows only racing stories: [pass]
    - "Teams" shows only team stories: [pass]
    - "Drivers" shows only driver stories: [pass]
    - "All News" shows every story: [pass]

  - AC1.1 (each news item shows a headline, publication date, and short summary): [pass]
  - Extra check, the page doesn't jump or scroll when a filter is clicked: [pass]

  - AC1.2 (newest to oldest) and AC1.3 ("No news updates available" message): not covered by this change.
- **What I learned:** I can tag HTML elements with `data-*` attributes and read them in Js with `dataset` which lets one small script filter content without separate code for each category. I also learned that `e.preventDefault()` stops a link's default behavior (like jumping to an anchor), and that toggling a CSS class is a clean way to show or hide elements.






## Entry [4]: December 3, 2026
- **User story:** Active page highlight not working
- **What I asked:** I asked the AI to fix my nav links because the active highlight didnt work. I shared my HTML and CSS for the .nav-links bar. After the first fix, I reported that the highlight stayed on HOME and didn't move to News, Standings, Schedule, or Results.
- **What the AI suggested:** claude explained that my .nav-links a { color: #ffffff; } rule was overriding the .active color because it was more specific. claude also pointed out that the underline's position: flex was invalid and that giving each link the same nav-links class as the container caused conflicts. For the highlight staying on HOME, it explained that class="active" was in every page, and suggested to put it on each page.
- **What I changed or rejected, and why:** i revised my css from what claude suggested and put the class="active" in every page so when i move to other pages the highlight moves where the active page is
- **How I tested it:** It highlights the page im in [List each acceptance criterion and mark pass/fail. For example:
  - HOME link is highlighted on index.html only: [pass]
  - NEWS link is highlighted on news.html only: [pass]
  - STANDINGS link is highlighted on standings.html only: [pass]
  - SCHEDULE link is highlighted on schedule.html only: [pass]
  - RESULTS link is highlighted on results.html only: [pass]
  - Hover effect still works on all links: [pass]
  - Active link looks fine in the mobile hamburger menu: [pass]
- **What I learned:** A more specific CSS selector (like `.nav-links a`) beats a less specific one (like `.active`), no matter which comes first, so styles can silently fail to apply. I also learned that a hard-coded `active` class has to be updated on every page, or set automatically with JavaScript by comparing the current URL to each link.





## Entry [5]: December 3, 2026
- **User story:** US1: View news in a single page also connected to Categorical Filtering)
- **What I asked:** I asked claude how to add a "newest to oldest" filter button to my news page's filter bar, so the news stories can be sorted by date.
- **What the AI suggested:** The AI suggested a single toggle button that switches between "Newest first" and "Oldest first". Each article gets a `data-date` attribute in `YYYY-MM-DD` format, and a JS function sorts the cards by that date and re-appends them to the grid. It also runs the sort on page load so the page always starts newest to oldest, and it works together with the category filters because the `hide` class stays on the cards.
- **What I changed or rejected, and why:** I set the data-date manually and added hover effects and changed the colors, font size and added border radius and kept the other suggestions of claude
- **How I tested it:**
  - AC1.2 (news articles are listed from newest to oldest):
    - On page load, the stories appear newest to oldest (30 Nov at the top, 27 Nov at the bottom): [pass]
    - Clicking the button switches to oldest first, and the label updates: [pass]
    - Clicking again switches back to newest first: [pass]
  - AC2.2 (category filters still show only matching items):
    - Sorting while "Racing" is selected keeps only the racing stories visible, in the new order: [pass]
    - Switching categories after sorting keeps the chosen order: [pass]
  - AC1.1 (headline, publication date, and short summary on each news item): still displayed correctly after sorting: [pass]
  - Extra check, the sort button looks right and still works on mobile screen sizes: [pass]
- **What I learned:** Sorting by the displayed text date ("30 NOV 2026") is unreliable, so I store a machine-readable date in a `data-date` attribute and sort on that. I also learned that re-appending existing elements with `appendChild` reorders them on the page without rebuilding them, and that the other classes on the cards, like the `hide` class from the category filter, are kept.




## Entry [6]: December 3, 2026
- **User story:** US3: Race Calendar view the race schedule in one place
- **What I asked:** I asked how to do AC3.2, which is showing the next upcoming Grand Prix at the top of the schedule with a "Next Race" badge. I then suggested using `class="status"` and `class="status next"` to tell finished races apart from the next one, and told the AI that only one unfinished race is left in my list.
- **What the AI suggested:** At first, the AI suggested adding a `data-date` to each race row and using JS to find the first race on or after today, give it a "Next Race" badge, and move it to the top. When I proposed using classes instead, it agreed and suggested `status finished` and `status next` with matching CSS, plus a short script that moves the `.status.next` row to the top. Since only one race is left, it said I can drop the `upcoming` class and that the remaining race could show "Upcoming" with a "NEXT RACE" badge so AC3.2 and AC3.3 are both met as written.
- **What I changed or rejected, and why:** I discarded the idea of data-date because it is too tedious and since there is only 1 unfinished race left i just decided to put the next race at the first of the row
- **How I tested it:**
  - AC3.2 (the next upcoming Grand Prix appears at the top of the schedule with a "Next Race" badge):
    - The remaining race is at the top of the list: [pass]
    - The "Next Race" badge is visible on that row: [pass]
  - AC3.3 (each race displays a status label of "Upcoming" or "Completed"):
    - Every finished race says "Completed" and is highlighted in green: [pass]
    - The remaining race says "Upcoming": [pass]
  - AC3.1 (each item shows the Grand Prix name, circuit location, and race date): still displays correctly on every row after my changes: [pass]

- **What I learned:** i can use a very difficult method of achieving what i want or use simple methods to get the same result.






## Entry [7]: December 3, 2026
- **User story:** None, extra design work. None of my criteria mention a header logo image. The change touches the navigation bar in US2 (AC2.1), so I re-checked that it still works.
- **What I asked:** I asked how to add an image to the header, then said I wanted it on the left, with the image first and the "FORMULA UPDATES" logo text after it. After that, I asked how to make the image round.
- **What the AI suggested:** Claude suggested putting the `<img>` inside the `.logo` link before the text, wrapping the text in a `.logo-text` div so the space between "FORMULA" and "UPDATES" isn't lost, and using `display: flex`, `align-items: center`, and `gap` on `.logo`. To make it round, it suggested a fixed, equal width and height, `border-radius: 50%`, and `object-fit: cover` so the image isn't squished. It also suggested shrinking both width and height together in the mobile media query so the circle doesn't turn into an oval.
- **What I changed or rejected, and why:** adjusted the height and width to 40px to make it small and fit the header.
- **How I tested it:**
  - Extra check, the image appears on the left, before the logo text: [pass]
  - Extra check, the image is a perfect circle, not an oval: [pass]
  - Extra check, the image loads correctly on every page (index, news, standings, schedule, results): [pass]
  - Extra check, the logo stays aligned with the hamburger button on mobile: [pass]
  - AC2.1 (the navigation bar still shows all five links, and the hamburger still opens and closes the menu after adding the image): [pass]
- **What I learned:** A circle needs a square box, so width and height must be equal before `border-radius: 50%` works, and `object-fit: cover` keeps a non-square image from stretching. I also learned that `display: flex` on a link treats the image and the text as separate items, so the text needs its own wrapper to keep the space between words.