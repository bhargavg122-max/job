const SimilarJobItem = ({jobDetails}) => (
  <li>
    <img
      src={jobDetails.company_logo_url}
      alt="similar job company logo"
    />
    <h1>{jobDetails.title}</h1>
    <p>{jobDetails.rating}</p>
    <p>{jobDetails.location}</p>
    <p>{jobDetails.employment_type}</p>
    <p>{jobDetails.job_description}</p>
  </li>
)

export default SimilarJobItem

