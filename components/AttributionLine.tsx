import React from "react";

interface AttributionLineProps {
  author?: string;
  license?: string;
  descriptionUrl?: string;
  className?: string;
}

export const AttributionLine: React.FC<AttributionLineProps> = ({
  author = "Wikimedia Contributor",
  license = "CC BY-SA 4.0",
  descriptionUrl = "https://commons.wikimedia.org",
  className = "",
}) => {
  return (
    <div className={`text-[11px] font-mono text-goldLeaf/80 flex items-center gap-1 overflow-hidden whitespace-nowrap text-ellipsis ${className}`}>
      <span>Photo:</span>
      <a
        href={descriptionUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline hover:text-goldLeaf font-medium truncate"
        title={`${author} (${license})`}
      >
        {author} · {license}
      </a>
    </div>
  );
};
