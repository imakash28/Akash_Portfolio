// Vercel serverless function: GET /api/codechef-stats?username=<handle>
// CodeChef has no public API, so this scrapes the public profile page HTML
// server-side (verified against the real markup as of this writing). CodeChef
// can change their page structure at any time without notice — if these
// regexes stop matching, this endpoint returns a clean error and the frontend
// (CodechefCard.jsx) shows a graceful "temporarily unavailable" message instead of breaking.

export default async function handler(req, res) {
  const { username } = req.query; // e.g. /api/codechef-stats?username=imakash28

  if (!username) {
    res.status(400).json({ error: 'username query param is required' }); // caller forgot ?username=
    return;
  }

  try {
    // fetch the user's public profile page HTML, same as a browser would
    const response = await fetch(`https://www.codechef.com/users/${username}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PortfolioBot/1.0)' }, // some sites block requests with no UA
    });
    if (!response.ok) throw new Error(`CodeChef responded ${response.status}`); // e.g. 404 = username doesn't exist

    const html = await response.text(); // the raw page HTML we'll regex against

    // each regex below targets one specific piece of markup on the profile page —
    // see this repo's chat history / commit notes for how each was verified against the real page
    const ratingMatch = html.match(/rating-number">\s*([\d.NA]+)\s*<\/div>/); // current rating, or the literal text "NA" if unrated
    const highestMatch = html.match(/Highest Rating (\d+)\)/); // best rating ever achieved
    const starsMatch = html.match(/rating-star">([\s\S]*?)<\/div>/); // the block containing one <span> per star
    const globalRankMatch = html.match(/class='global-rank'>(\d+)</); // worldwide rank
    const countryRankMatch = html.match(/class='country-rank'>(\d+)</); // rank within the user's country
    const allRatingMatch = html.match(/var all_rating\s*=\s*(\[[\s\S]*?\]);/); // JS array embedded in the page: full contest history

    const currentRating = ratingMatch ? ratingMatch[1].trim() : null;
    const starCount = starsMatch ? (starsMatch[1].match(/<span/g) || []).length : null; // count the <span> stars found

    let ratingHistory = []; // will become [{date, contest, rating}, ...] for the graph
    if (allRatingMatch) {
      const contests = JSON.parse(allRatingMatch[1]); // the page embeds this as real JSON, safe to parse directly
      ratingHistory = contests.map((c) => ({
        date: c.end_date?.split(' ')[0] ?? '', // "2021-03-15 15:00:04" -> "2021-03-15"
        contest: c.name, // e.g. "March Challenge 2021 Division 3"
        rating: Number(c.rating), // rating *after* that contest
      }));
    }

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate'); // cache 1hr at the edge, refresh in background after
    res.status(200).json({
      currentRating: currentRating === 'NA' ? 'Unrated' : currentRating, // CodeChef shows "NA" for brand-new/inactive accounts
      highestRating: highestMatch ? highestMatch[1] : null,
      stars: starCount ? `${starCount}★` : null,
      globalRank: globalRankMatch ? globalRankMatch[1] : null,
      countryRank: countryRankMatch ? countryRankMatch[1] : null,
      ratingHistory,
    });
  } catch (err) {
    // anything above threw (page structure changed, network error, bad username) -> return a clean error
    // the frontend's useApiStats hook turns this into the "temporarily unavailable" message
    res.status(502).json({ error: 'Failed to fetch CodeChef stats', detail: err.message });
  }
}
