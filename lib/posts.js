/* ==========================================================================
   posts.js, the blog's posts, newest first
   Each post is its own page under app/blog/<slug>. This list feeds the blog
   index and the announcement at the top of the landing page.
   ========================================================================== */

export const CAC_POST = {
  slug: 'congressional-app-challenge',
  href: '/blog/congressional-app-challenge',
  title: 'VolunteerU won the 2026 Congressional App Challenge in Indiana’s 7th District',
  summary: 'Congressman André Carson’s office told us on December 17 that VolunteerU is this year’s winner.',
  date: '2026-12-24',
  dateLabel: 'December 24, 2026',
};

export const POSTS = [CAC_POST];
