// Vercel serverless function: GET /api/leetcode-stats?username=<handle>
// Proxies LeetCode's unofficial GraphQL endpoint server-side (it blocks direct
// browser calls via CORS, and shouldn't be queried from client JS anyway).
// NOTE: this is an undocumented, unofficial endpoint — LeetCode can change or
// rate-limit it without notice. The frontend (LeetcodeCard.jsx) fails gracefully if so.

// The GraphQL query we send to LeetCode: ask for solved-count-by-difficulty + global ranking
const QUERY = `
  query userStats($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {  # accepted-submission counts, one entry per difficulty ("All"/"Easy"/"Medium"/"Hard")
          difficulty
          count
        }
      }
      profile {
        ranking  # LeetCode's global ranking number for this user
      }
    }
  }
`;

export default async function handler(req, res) {
  const { username } = req.query; // e.g. /api/leetcode-stats?username=imakash28

  if (!username) {
    res.status(400).json({ error: 'username query param is required' }); // caller forgot ?username=
    return;
  }

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: `https://leetcode.com/${username}/`, // LeetCode's endpoint checks this header
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }), // send the query above with the requested username
    });

    if (!response.ok) throw new Error(`LeetCode responded ${response.status}`); // non-2xx -> jump to catch block

    const json = await response.json(); // parse LeetCode's GraphQL response
    const user = json?.data?.matchedUser; // undefined if the username doesn't exist
    if (!user) throw new Error('User not found');

    // reshape LeetCode's [{difficulty, count}, ...] array into {all: n, easy: n, medium: n, hard: n}
    const counts = Object.fromEntries(
      user.submitStatsGlobal.acSubmissionNum.map((s) => [s.difficulty.toLowerCase(), s.count])
    );

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate'); // cache 1hr at the edge, refresh in background after
    res.status(200).json({
      totalSolved: counts.all ?? 0, // "All" difficulty = the grand total
      easySolved: counts.easy ?? 0,
      mediumSolved: counts.medium ?? 0,
      hardSolved: counts.hard ?? 0,
      ranking: user.profile?.ranking ?? null, // null if LeetCode didn't return one
    });
  } catch (err) {
    // anything above threw (bad response, missing user, network error) -> return a clean error
    // the frontend's useApiStats hook turns this into the "temporarily unavailable" message
    res.status(502).json({ error: 'Failed to fetch LeetCode stats', detail: err.message });
  }
}
