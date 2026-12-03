# Acceptance Criteria

### Feature: F1 Updates Dashboard
US1: As a user, I want to view news details in a single page, so that I can stay updated without checking multiple websites and social media platforms.
- AC1.1: Given I open the News page, when it loads, then I see each news item with a headline, a publication date, and a short summary, listed from newest to oldest.
- AC1.2: Given I am on the News page, when I click the sort button, then the news items reverse their order (newest first or oldest first) and the button label changes to show the current order.

### Feature: Categorical Filtering
US2: As a user, I want to navigate between sections and filter news by category, so that I can quickly browse the exact race content I need.
- AC2.1: Given I am on any page, when I look at the navigation bar, then I see links labeled Home, News, Standings, Schedule, and Results, and the link for the page I am on is highlighted. When the screen is narrower than 900px, the links are replaced by a hamburger button that opens and closes the menu when clicked.
- AC2.2: Given I am on the News page, when I click Racing, Teams, or Drivers, then only the news items in that category are shown and that filter is highlighted. When I click All News, every item is shown again.


### Feature: Race Calendar
US3: As a user, I want to view the race schedule in one place, so that I can easily check upcoming race dates.
- AC3.1: Given I open the Schedule page, when it loads, then each race shows its Grand Prix name, circuit location, and race date.
- AC3.2: Given at least one race has not happened yet, when I open the Schedule page, then the next upcoming race is at the top of the list with a "Next Race" badge and the status "Upcoming," and every finished race shows the status "Completed."
- AC3.3: Given all races have been completed, when I open the Schedule page, then every race shows "Completed" and no "Next Race" badge appears.