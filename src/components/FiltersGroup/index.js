const FiltersGroup = ({
  employmentTypesList,
  salaryRangesList,
  changeEmploymentType,
  changeSalaryRange,
}) => {
  const onChangeEmployment = event => {
    changeEmploymentType(event.target.value)
  }

  const onChangeSalary = event => {
    changeSalaryRange(event.target.value)
  }

  return (
    <div>
      <h1>Type of Employment</h1>
      <ul>
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId}>
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={onChangeEmployment}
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
              value={each.salaryRangeId}
              onChange={onChangeSalary}
            />
            <label htmlFor={each.salaryRangeId}>{each.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FiltersGroup
