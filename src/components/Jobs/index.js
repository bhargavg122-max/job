import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

const Jobs = () => {
  const [jobsList, setJobsList] = useState([])
  const [profile, setProfile] = useState({})
  const [employmentTypes, setEmploymentTypes] = useState([])
  const [salaryRange, setSalaryRange] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [apiStatus, setApiStatus] = useState('INITIAL') // INITIAL, IN_PROGRESS, SUCCESS, FAILURE
  const [profileStatus, setProfileStatus] = useState('INITIAL')

  const jobsApiUrl = 'https://apis.ccbp.in/jobs'
  const profileApiUrl = 'https://apis.ccbp.in/profile'

  const jwtToken = Cookies.get('jwt_token')

  const fetchProfile = async () => {
    setProfileStatus('IN_PROGRESS')
    try {
      const response = await fetch(profileApiUrl, {
        headers: {Authorization: `Bearer ${jwtToken}`},
      })
      if (response.ok) {
        const data = await response.json()
        setProfile(data.profile_details)
        setProfileStatus('SUCCESS')
      } else {
        setProfileStatus('FAILURE')
      }
    } catch (e) {
      setProfileStatus('FAILURE')
    }
  }

  const fetchJobs = async () => {
    setApiStatus('IN_PROGRESS')
    const employmentQuery = employmentTypes.join(',')
    const queryParams = `?employment_type=${employmentQuery}&minimum_package=${salaryRange}&search=${searchInput}`

    try {
      const response = await fetch(`${jobsApiUrl}${queryParams}`, {
        headers: {Authorization: `Bearer ${jwtToken}`},
      })
      if (response.ok) {
        const data = await response.json()
        setJobsList(data.jobs)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    } catch (e) {
      setApiStatus('FAILURE')
    }
  }

  useEffect(() => {
    fetchProfile()
    fetchJobs()
  }, [])

  useEffect(() => {
    fetchJobs()
  }, [employmentTypes, salaryRange])

  const handleEmploymentChange = event => {
    const {value, checked} = event.target
    if (checked) {
      setEmploymentTypes([...employmentTypes, value])
    } else {
      setEmploymentTypes(employmentTypes.filter(type => type !== value))
    }
  }

  const handleSalaryChange = event => {
    setSalaryRange(event.target.value)
  }

  const handleSearchChange = event => setSearchInput(event.target.value)

  const handleSearchClick = () => fetchJobs()

  const retryJobs = () => fetchJobs()
  const retryProfile = () => fetchProfile()

  const renderProfile = () => {
    if (profileStatus === 'IN_PROGRESS')
      return <div data-testid='loader'>Loading...</div>
    if (profileStatus === 'FAILURE')
      return (
        <button type='button' onClick={retryProfile}>
          Retry
        </button>
      )
    return (
      <div>
        <img src={profile.profile_image_url} alt='profile' />
        <h1>{profile.name}</h1>
        <p>{profile.short_bio}</p>
      </div>
    )
  }

  const renderJobs = () => {
    if (apiStatus === 'IN_PROGRESS')
      return <div data-testid='loader'>Loading...</div>
    if (apiStatus === 'FAILURE')
      return (
        <div>
          <img
            src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
            alt='failure view'
          />
          <h1>Oops! Something Went Wrong</h1>
          <p>We cannot seem to find the page you are looking for</p>
          <button type='button' onClick={retryJobs}>
            Retry
          </button>
        </div>
      )
    if (jobsList.length === 0)
      return (
        <div>
          <img
            src='https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
            alt='no jobs'
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )

    return (
      <ul>
        {jobsList.map(job => (
          <Link to={`/jobs/${job.id}`} key={job.id}>
            <li>
              <img src={job.company_logo_url} alt='company logo' />
              <h1>{job.title}</h1>
              <p>{job.rating}</p>
              <p>{job.location}</p>
              <p>{job.employment_type}</p>
              <p>{job.job_description}</p>
            </li>
          </Link>
        ))}
      </ul>
    )
  }

  return (
    <div>
      <header>
        <Link to='/'>
          <img
            src='https://assets.ccbp.in/frontend/react-js/logo-img.png'
            alt='website logo'
          />
        </Link>
      </header>

      <main>
        {/* Profile Section */}
        {renderProfile()}

        {/* Filters */}
        <div>
          <h1>Type of Employment</h1>
          <ul>
            <li>
              <label>
                <input
                  type='checkbox'
                  value='FULLTIME'
                  onChange={handleEmploymentChange}
                />
                Full Time
              </label>
            </li>
            <li>
              <label>
                <input
                  type='checkbox'
                  value='PARTTIME'
                  onChange={handleEmploymentChange}
                />
                Part Time
              </label>
            </li>
            <li>
              <label>
                <input
                  type='checkbox'
                  value='FREELANCE'
                  onChange={handleEmploymentChange}
                />
                Freelance
              </label>
            </li>
          </ul>

          <h1>Salary Range</h1>
          <ul>
            <li>
              <label>
                <input
                  type='radio'
                  name='salaryRange'
                  value='1000000'
                  onChange={handleSalaryChange}
                />
                10 LPA
              </label>
            </li>
            <li>
              <label>
                <input
                  type='radio'
                  name='salaryRange'
                  value='2000000'
                  onChange={handleSalaryChange}
                />
                20 LPA
              </label>
            </li>
          </ul>

          <div>
            <input
              type='search'
              value={searchInput}
              onChange={handleSearchChange}
              placeholder='Search'
            />
            <button
              type='button'
              data-testid='searchButton'
              onClick={handleSearchClick}
            >
              Search
            </button>
          </div>
        </div>

        {/* Jobs List */}
        {renderJobs()}
      </main>
    </div>
  )
}

export default Jobs
