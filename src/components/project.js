import React from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLink } from '@fortawesome/free-solid-svg-icons';
import { GatsbyImage } from 'gatsby-plugin-image';
import { ProjectsSectionWrapper } from '../styles/elements';

const Project = ({ project, image }) => {
  let projectImg;
  if (project.img === 'ManaMaker') {
    projectImg = image.ManaMaker.childImageSharp.gatsbyImageData;
  } else if (project.img === 'RandomCommander') {
    projectImg = image.RandomCommander.childImageSharp.gatsbyImageData;
  } else if (project.img === 'BecomeByDoing') {
    projectImg = image.BecomeByDoing.childImageSharp.gatsbyImageData;
  } else {
    projectImg = image.TomatoTimer.childImageSharp.gatsbyImageData;
  }

  return (
    <ProjectsSectionWrapper id={project.img}>
      <div>
        <h2>{project.title}</h2>
        <a href={project.siteURL} target="_blank" rel="noopener noreferrer">
          <GatsbyImage image={projectImg} alt={project.title} />
        </a>
        <p>{project.desc}</p>
        <div className="projectLinks">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} size="2x" /> Github
          </a>
          <a href={project.siteURL} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faLink} size="2x" /> Website
          </a>
        </div>
      </div>
    </ProjectsSectionWrapper>
  );
};
Project.propTypes = {
  project: PropTypes.object.isRequired,
  image: PropTypes.object.isRequired,
};

export default Project;
