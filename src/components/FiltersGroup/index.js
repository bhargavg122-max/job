const FiltersGroup = ({
  employmentTypesList,
  salaryRangesList,
  changeEmploymentType,
  changeSalaryRange,
}) => (
  <div>
    <h1>Type of Employment</h1>
    <ul>
      {employmentTypesList.map(each => (
        <li key={each.employmentTypeId}>
          <input
            type="checkbox"
            id={each.employmentTypeId}
            onChange={() => changeEmploymentType(each.employmentTypeId)}
          />
          <label htmlFor={each.employmentTypeId}>{each.label}</label>
        </li>
      ))}
    </ul>

    <h1>Salary Range</h1>
    <ul>
      {salaryRangesList.map(each => (
        <li key={each.salaryRangeId}>
          <input
            type="radio"
            name="salary"
            id={each.salaryRangeId}
            onChange={() => changeSalaryRange(each.salaryRangeId)}
          />
          <label htmlFor={each.salaryRangeId}>{each.label}</label>
        </li>
      ))}
    </ul>
  </div>
)

export default FiltersGroup

