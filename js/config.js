'use strict';
/* ---------- settings an editor changes without touching the app code ---------- */
const APP = {
  // Banners shown at the top of the Hành trình tab between two dates (inclusive), newest first.
  // Use them for campaigns, events, a new-content notice or an ad. The learner can hide each one.
  // link is optional and opens in a new tab.
  campaigns: [
    // { id: 'tet-2027', from: '2027-01-20', to: '2027-02-10', title: 'Học từ vựng Tết', text: '10 từ về Tết trong tuần này.', link: { label: 'Xem thêm', url: 'https://example.com' } },
  ],
  // Social hook, empty until accounts and friends exist (see docs/supabase-plan.md).
  // When set to { nudge() {...} }, the "Nhờ bạn rủ học" button shows for learners who said they feel bored.
  social: null,
};
