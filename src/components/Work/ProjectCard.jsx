import React from "react";
import PropTypes from "prop-types";
import { ExternalLink } from "lucide-react";

const ProjectCard = ({
  title,
  description,
  type,
  tags,
  projectLink,
  color,
  classes = "",
}) => {
  return (
    <div
      style={{ backgroundColor: color }}
      className={
        "border border-black rounded-2xl p-5 flex flex-col gap-4 shadow-md transition-all duration-300 " +
        "hover:-translate-y-1 hover:shadow-xl " +
        classes
      }
    >
      {type && (
        <p className="font-mono text-[11px] text-gray-700 uppercase tracking-wide">
          {type}
        </p>
      )}

      <div>
        <h3 className="text-[16px] font-semibold text-gray-800 mb-1">
          {title}
        </h3>

        {description && (
          <p className="text-[13px] text-gray-700 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="font-mono text-[11px] border border-black px-2.5 py-0.5 rounded-md bg-white/60 text-gray-800"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* link */}
      {projectLink && (
        <a
          href={projectLink}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-gray-800 underline"
        >
          View project
          <ExternalLink size={13} />
        </a>
      )}
    </div>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  type: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  projectLink: PropTypes.string,
  bgColor: PropTypes.string,
  classes: PropTypes.string,
};

export default ProjectCard;
