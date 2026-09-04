import React from 'react'; // needed for JSX
import { FaExternalLinkAlt } from 'react-icons/fa'; // "opens in new tab" icon
import { SiLeetcode } from 'react-icons/si'; // LeetCode logo icon
import { useApiStats } from '../../hooks/useApiStats'; // shared fetch-with-status hook
import { cardClass, profileLinkClass } from './styles'; // shared card look
import Stat from './Stat'; // small number+label tile

// Fetches live LeetCode stats via our own serverless proxy: api/leetcode-stats.js
// (LeetCode has no official public API, and its unofficial GraphQL endpoint blocks
// direct browser calls — see that file's comments for the full explanation).
const LeetcodeCard = ({ username, link }) => {
  const { status, data } = useApiStats(`/api/leetcode-stats?username=${username}`); // status: loading | success | error

  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between mb-4">
        {/* card title + icon */}
        <h3 className="flex items-center gap-2 font-semibold">
          <SiLeetcode /> LeetCode
        </h3>
        {/* link out to the real profile */}
        <a href={link} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>
          View profile <FaExternalLinkAlt className="text-[10px]" />
        </a>
      </div>

      {status === 'loading' && <p className="text-sm text-muted-foreground">Loading...</p>} {/* fetch in flight */}

      {status === 'error' && (
        // API failed/unavailable (rate-limited, LeetCode changed something, etc.) — fail gracefully, don't break the page
        <p className="text-sm text-muted-foreground italic">
          LeetCode stats are temporarily unavailable — please check the profile link directly.
        </p>
      )}

      {status === 'success' && data && (
        // 2x3 grid of the stats returned by api/leetcode-stats.js
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Stat label="Total Solved" value={data.totalSolved} />
          <Stat label="Ranking" value={data.ranking ? `#${data.ranking.toLocaleString()}` : '—'} />
          <Stat label="Easy" value={data.easySolved} accent="text-green-500" />
          <Stat label="Medium" value={data.mediumSolved} accent="text-yellow-500" />
          <Stat label="Hard" value={data.hardSolved} accent="text-red-500" />
          <Stat label="Acceptance" value={data.acceptanceRate ? `${data.acceptanceRate}%` : '—'} />
        </div>
      )}
    </div>
  );
};

export default LeetcodeCard;
