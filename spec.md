# Specification

## Summary
**Goal:** Add Internet Identity authentication, per-user on-chain ratings, and community drink submission to the Energy Drink Rankings app.

**Planned changes:**
- Integrate Internet Identity auth with a Login/Logout button in the navigation bar; expose the authenticated principal app-wide
- Implement a Motoko backend (single actor in `backend/main.mo`) with stable storage for:
  - Per-user ratings keyed by `(principal, drinkId)` with 7 category scores
  - `submitRating`, `getRatingsForDrink`, and `getMyRating` functions
  - Community drinks with auto-generated ID, name, optional description, and creator principal
  - `addCommunityDrink`, `getCommunityDrinks` functions
- Update the Community Ratings section to load and save ratings via the backend instead of localStorage; pre-populate sliders for authenticated users with their previously submitted scores
- Show a "Log in to rate" prompt to unauthenticated users instead of enabled sliders
- Add an "Add a New Drink" form (visible only to authenticated users) inside the Community Ratings section with a required name field, optional description field, and 7 category sliders (0–10, step 0.1); on submit, calls `addCommunityDrink` and `submitRating`
- Display community-submitted drink cards in the same grid as the original 5 drinks, showing name, optional description, truncated creator principal, aggregate scores, and submission count
- Community drinks support ratings from other authenticated users using the same slider interface
- Leaderboard and Compare section continue to reflect the community aggregate from the backend

**User-visible outcome:** Visitors can log in with Internet Identity, submit and update their own ratings saved on-chain, add new community drinks with initial ratings, and see live community aggregate scores across all drinks including community-submitted ones.
