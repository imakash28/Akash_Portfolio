import React from 'react'; // needed for JSX
import { motion } from 'framer-motion'; // scroll-in animation for the section heading
import GithubCard from './coding/GithubCard'; // GitHub contribution calendar card
import LeetcodeCard from './coding/LeetcodeCard'; // LeetCode stats card
import CodechefCard from './coding/CodechefCard'; // CodeChef rating-history card

// ---------------------------------------------------------------------------
// FEATURE TOGGLES — flip any of these to show/hide that card. Nothing is
// deleted when a flag is off; the card's code and its data source both stay
// intact, it's just not rendered. This is the one place to change to turn a
// card back on or off — no need to touch the layout code below.
// ---------------------------------------------------------------------------
const SHOW_GITHUB = false; // GitHub calendar — off because the public github.com account has very little activity
// (real coding activity may live on a private/enterprise GitHub, which can never be shown here — see chat history)
const SHOW_LEETCODE = true; // LeetCode stats — problems solved, ranking, difficulty breakdown
const SHOW_CODECHEF = true; // CodeChef stats — current/highest rating, stars, contest rating-history graph

const CodingProfiles = ({ usernames, social }) => {
  // if every card is off, don't render an empty section at all
  if (!SHOW_GITHUB && !SHOW_LEETCODE && !SHOW_CODECHEF) return null;

  return (
    <section id="coding" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        {/* section heading, fades/slides in once when scrolled into view */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Coding Profiles
          </h2>
          <p className="text-sm text-muted-foreground mt-2">Live activity, pulled directly from the profiles below.</p>
        </motion.div>

        {/* GitHub gets its own full-width row (the calendar is wide) when enabled */}
        {SHOW_GITHUB && (
          <div className="mb-6">
            <GithubCard username={usernames.github} link={social.github} />
          </div>
        )}

        {/* LeetCode + CodeChef share a 2-column row when either (or both) are enabled */}
        {(SHOW_LEETCODE || SHOW_CODECHEF) && (
          <div className="grid gap-6 lg:grid-cols-2">
            {SHOW_LEETCODE && <LeetcodeCard username={usernames.leetcode} link={social.leetcode} />}
            {SHOW_CODECHEF && <CodechefCard username={usernames.codechef} link={social.codechef} />}
          </div>
        )}
      </div>
    </section>
  );
};

export default CodingProfiles;
