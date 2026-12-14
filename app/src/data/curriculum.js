import cpp from './stages/cpp.js';
import ds from './stages/ds.js';
import algorithms from './stages/algorithms.js';
import engineering from './stages/engineering.js';
import design from './stages/design.js';
import systems from './stages/systems.js';
import lld from './stages/lld.js';
import production from './stages/production.js';
import interview from './stages/interview.js';

export const CURRICULUM = {
  version: 2,
  goal: 'Progressive preparation for a Backend & Systems engineer targeting top-tier interviews (FAANG L4/L5) across C++, DSA, LLD, concurrency, distributed systems, and production engineering. Study 3 hours × 5 days per week; no fixed deadline—progress is governed by independent mastery gates rather than week count. This roadmap supports readiness and does not guarantee a job.',
  weeklyHours: 15,
  stages: [
    cpp,
    ds,
    algorithms,
    engineering,
    design,
    systems,
    lld,
    production,
    interview,
  ],
};

export default CURRICULUM;
