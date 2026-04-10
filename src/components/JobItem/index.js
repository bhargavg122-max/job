// JobItem.js
import React from 'react'
import {Link} from 'react-router-dom'

const JobItem = props => {
  const {jobDetails} = props
  const {
    id,
    title,
    company_logo_url,
    rating,
    location,
    employment_type,
    job_description,
  } = jobDetails

  return (
    <li key={id} className="job-item">
      <Link to={`/jobs/${id}`} className="job-link">
        <div className="job-card">
          <div className="job-logo-rating">
            <img
              src={company_logo_url}
              alt="company logo"
              className="company-logo"
            />
            <div className="job-title-rating">
              <h1 className="job-title">{title}</h1>
              <p className="job-rating">{rating}</p>
            </div>
          </div>
          <div className="job-location-type">
            <p className="job-location">{location}</p>
            <p className="job-employment-type">{employment_type}</p>
          </div>
          <div className="job-description">
            <h1>Description</h1>
            <p>{job_description}</p>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default JobItem

