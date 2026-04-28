import React from "react";
import PropTypes from "prop-types";

const SkillCard = ({ imgSrc, label, desc, classes }) => {
  return (
    <div
      className={
        "flex items-center gap-3 border border-black bg-white rounded-2xl p-3 group " +
        classes
      }
    >
      <figure className="rounded-lg overflow-hidden w-12 h-12 p-2">
        <img src={imgSrc} alt={label} width={50} height={50} />
      </figure>
      <div>
        <h3> {label} </h3>
        <p className="text-zinc-400 text-sm"> {desc} </p>
      </div>
    </div>
  );
};

// SKILLS CARD PROP TYPES
SkillCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  classes: PropTypes.string,
};

export default SkillCard;
