import React from 'react'; // needed for JSX
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'; // charting library for the rating-history graph
import { FaExternalLinkAlt } from 'react-icons/fa'; // "opens in new tab" icon
import { SiCodechef } from 'react-icons/si'; // CodeChef logo icon
import { useApiStats } from '../../hooks/useApiStats'; // shared fetch-with-status hook
import { cardClass, profileLinkClass } from './styles'; // shared card look
import Stat from './Stat'; // small number+label tile

// Fetches live CodeChef stats via our own serverless proxy: api/codechef-stats.js
// (CodeChef has no public API at all — that function scrapes the public profile page HTML).
// CodeChef is contest-based, not activity-based, so we show a rating-history line graph
// instead of a daily calendar like GitHub/LeetCode.
const CodechefCard = ({ username, link }) => {
  const { status, data } = useApiStats(`/api/codechef-stats?username=${username}`); // status: loading | success | error

  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between mb-4">
        {/* card title + icon */}
        <h3 className="flex items-center gap-2 font-semibold">
          <SiCodechef /> CodeChef
        </h3>
        {/* link out to the real profile */}
        <a href={link} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>
          View profile <FaExternalLinkAlt className="text-[10px]" />
        </a>
      </div>

      {status === 'loading' && <p className="text-sm text-muted-foreground">Loading...</p>} {/* fetch in flight */}

      {status === 'error' && (
        // API failed/unavailable (CodeChef changed their page markup, rate-limited, etc.)
        <p className="text-sm text-muted-foreground italic">
          CodeChef stats are temporarily unavailable — please check the profile link directly.
        </p>
      )}

      {status === 'success' && data && (
        <>
          {/* current rating / highest rating / stars, side by side */}
          <div className="grid grid-cols-3 gap-3 text-sm mb-4">
            <Stat label="Rating" value={data.currentRating} />
            <Stat label="Highest" value={data.highestRating} />
            <Stat label="Stars" value={data.stars} />
          </div>

          {/* only draw the graph if there's more than one contest to plot a line between */}
          {data.ratingHistory?.length > 1 && (
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.ratingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /> {/* faint background grid */}
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} hide /> {/* contest dates, hidden to save space */}
                  <YAxis tick={{ fontSize: 10 }} width={30} /> {/* rating scale */}
                  <Tooltip
                    contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontSize: 12 }}
                    labelFormatter={(v) => `Contest: ${v}`} // hover tooltip shows which contest
                  />
                  <Line type="monotone" dataKey="rating" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} /> {/* the actual rating line */}
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CodechefCard;
