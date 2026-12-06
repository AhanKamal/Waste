function FormField({ aside, children, className = '', id, label }) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <div className="field-label-row">
        <label htmlFor={id}>{label}</label>
        {aside}
      </div>
      {children}
    </div>
  )
}

export default FormField
