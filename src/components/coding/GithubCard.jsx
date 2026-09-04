import React from 'react'; // needed for JSX
import GitHubCalendar from 'react-github-calendar'; // 3rd-party lib: renders GitHub's public contribution heatmap
import { FaExternalLinkAlt } from 'react-icons/fa'; // small "opens in new tab" icon
import { SiGithub } from 'react-icons/si'; // GitHub logo icon
import { cardClass, profileLinkClass } from './styles'; // shared card look

// Shows the real, public GitHub contribution calendar for `username`.
// No token/API key needed — react-github-calendar reads GitHub's own public data,
// the same data anyone sees visiting github.com/<username>.
// NOTE: this only reflects PUBLIC github.com activity — commits on a private/enterprise
// GitHub instance (e.g. a company's internal GitHub) will never appear here.
const GithubCard = ({ username, link }) => (
  <div className={cardClass}>
    <div className="flex items-center justify-between mb-4">
      {/* card title + icon */}
      <h3 className="flex items-center gap-2 font-semibold">
        <SiGithub /> GitHub Contributions
      </h3>
      {/* link out to the real profile so visitors can verify/see more */}
      <a href={link} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>
        View profile <FaExternalLinkAlt className="text-[10px]" />
      </a>
    </div>

    {/* horizontal scroll on small screens since the calendar is wide */}
    <div className="overflow-x-auto">
      <GitHubCalendar
        username={username} // whose calendar to fetch/render
        colorScheme="dark" // matches the site's dark-mode palette
        fontSize={12} // month/weekday label size
        blockSize={11} // size of each day-square
        blockMargin={3} // spacing between day-squares
        errorMessage="Couldn't load GitHub contributions right now." // shown if the fetch fails
      />
    </div>
  </div>
);

export default GithubCard;
