import React, { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import { FaCertificate } from 'react-icons/fa';
import { SiCisco, SiCoursera } from 'react-icons/si';

// Maps an issuer name to a brand icon + accent color for the card front/back.
// Falls back to a generic certificate icon for issuers with no matching brand icon.
const ISSUER_STYLE = {
  Cisco: { Icon: SiCisco, color: '#1BA0D7' },
  Coursera: { Icon: SiCoursera, color: '#0056D2' },
};

const Certifications = ({ certifications }) => {
  const [flipped, setFlipped] = useState({});
  const toggleFlip = (key) => setFlipped((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <section id="certifications" className="py-16 sm:py-20 lg:py-24 bg-foreground/[0.02]">
      <div className="container text-center">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Certifications & Badges</h2>
          <p className="mt-2 text-muted-foreground">Recognized achievements in the field of technology.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, i) => {
            const { Icon, color } = ISSUER_STYLE[cert.issuer] || { Icon: FaCertificate, color: '#71717a' };
            const canFlip = Boolean(cert.image); // only certs with a real earned-badge image can flip to show it

            const front = (
              <div
                className={`rounded-md border border-border bg-card p-6 shadow-sm h-full ${canFlip ? 'cursor-pointer' : ''}`}
                onClick={canFlip ? () => toggleFlip(i) : undefined}
              >
                {cert.logo ? (
                  // A real issuer logo image (for issuers with no react-icons brand match, e.g. TripleByte, NPTEL)
                  <img src={cert.logo} alt={`${cert.issuer} logo`} className="h-10 mx-auto mb-3 object-contain" loading="lazy" />
                ) : (
                  <Icon size={40} className="mx-auto mb-3" style={{ color }} />
                )}
                <h3 className="text-lg font-semibold">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">Issued By: {cert.issuer}</p>
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-block mt-3 text-primary font-medium"
                  >
                    View Certificate
                  </a>
                ) : (
                  <span className="inline-block mt-3 text-muted-foreground/70 text-sm">No public link available</span>
                )}
              </div>
            );

            if (!canFlip) return <div key={cert.name}>{front}</div>;

            return (
              <ReactCardFlip key={cert.name} isFlipped={Boolean(flipped[i])} flipDirection="horizontal">
                {front}
                <div
                  className="rounded-md border border-border p-4 text-white cursor-pointer h-full flex items-center justify-center"
                  style={{ backgroundColor: color }}
                  onClick={() => toggleFlip(i)}
                >
                  <img src={cert.image} alt={`${cert.name} badge`} className="w-full h-auto rounded-md" loading="lazy" />
                </div>
              </ReactCardFlip>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
