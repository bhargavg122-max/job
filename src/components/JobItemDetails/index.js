import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    })

    if (response.ok) {
      const data = await response.json()
      this.setState({
        jobDetails: data.job_details,
        similarJobs: data.similar_jobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobDetails}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      company_logo_url,
      title,
      rating,
      location,
      employment_type,
      package_per_annum,
      job_description,
      company_website_url,
      skills,
      life_at_company,
    } = jobDetails

    return (
      <>
        <Header />

        <div>
          <img
            src={company_logo_url}
            alt="job details company logo"
          />
          <h1>{title}</h1>
          <p>{rating}</p>
          <p>{location}</p>
          <p>{employment_type}</p>
          <p>{package_per_annum}</p>

          <h1>Description</h1>
          <p>{job_description}</p>
          <a href={company_website_url} target="_blank" rel="noreferrer">
            Visit
          </a>

          <h1>Description</h1>
          <h1>Description</h1>
          <h1>Description</h1>

          <h1>Skills</h1>
          <ul>
            {skills.map(each => (
              <li key={each.name}>
                <img src={each.image_url} alt={each.name} />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>

          <h1>Life at Company</h1>
          <p>{life_at_company.description}</p>
          <img
            src={life_at_company.image_url}
            alt="life at company"
          />

          <h1>Similar Jobs</h1>
          <ul>
            {similarJobs.map(each => (
              <SimilarJobItem key={each.id} jobDetails={each} />
            ))}
          </ul>
        </div>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }
}

export default JobItemDetails

