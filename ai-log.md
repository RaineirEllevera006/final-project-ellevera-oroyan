# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [12/1/2026]
- **User story:** Responsive Navigation Bar
- **What I asked:** I want to make a responsive navigation bar that turns into a hamburger when i squeeze the screen
- **What the AI suggested:** Claude added a hamburger button to my HTML and hide the nav links in a media query and a js click event to toggle open the hamburger
- **What I changed or rejected, and why:** I changed the colors to match the websites color and added a <script></script> to my header because it did not work when i first tested it because i forgot about it
- **How I tested it:** I squeezed the window browser and see if the nav bar would turn into a hamburger and use the browser DevTool device mode to see if it works and it did and then clicked it to see if the nav link are there, so overall it passed my acceptance criteria of responsive navigation
- **What I learned:** responsive navigation bar using css and javascript and do not forget to connect my html to the js

## Entry [2]: December 2, 2026
- **User story:** Driver image placement issue
- **What I asked:** I asked how to fix the position of the driver picture to the left of each driver's name in the standings table. When I added the image, the names got displaced, so I pasted the HTML and my CSS to see what's the problem.
- **What the AI suggested:** The AI explained that an inline image sits on the text baseline, which pushes the name down to the bottom of the 40px image. It suggested to add display: flex and vertical-align: middle.
- **What I changed or rejected, and why:** I added what claude suggested in the css and fixed the position of the driver images
- **How I tested it:** The images actually appeared on the left side of the drivers' name and the size is just right

[List each acceptance criterion and mark pass/fail. For example:
  - Driver picture appears to the left of the name: [pass/fail]
  - Name is vertically centered with the picture: [pass/fail]
  - Other columns (position, team, wins, points) line up in the same row: [pass/fail]
  - Pictures stay round and don't squish on a narrow screen: [pass/fail]
  - Checked every driver row, not just the first: [yes/no]]
- **What I learned:** Images are inline elements that align to the text baseline by default, so putting one next to text can push the text out of place. Wrapping them in a flex container with `align-items: center` aligns them reliably. I also learned not to put `display: flex` directly on a `<td>`, because it breaks the table cell layout.