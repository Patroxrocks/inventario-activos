function Campo({ campo, value, error, onChange }) {
  const { nombre, etiqueta, tipo = 'text', obligatorio, opciones, textos, placeholder, ancho } = campo
  const idError = `${nombre}-error`

  const props = {
    id: nombre,
    name: nombre,
    value,
    onChange: (e) => onChange(nombre, e.target.value),
    'aria-required': obligatorio,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? idError : undefined,
  }
  const invalido = error ? ' is-invalid' : ''

  let control
  if (opciones) {
    control = (
      <select className={`form-select${invalido}`} {...props}>
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {textos?.[opcion] ?? opcion}
          </option>
        ))}
      </select>
    )
  } else if (tipo === 'textarea') {
    control = (
      <textarea className={`form-control${invalido}`} rows="3" placeholder={placeholder} {...props} />
    )
  } else {
    control = (
      <input className={`form-control${invalido}`} type={tipo} placeholder={placeholder} {...props} />
    )
  }

  return (
    <div className={ancho}>
      <label className="form-label" htmlFor={nombre}>
        {etiqueta}
        {obligatorio && <span className="text-danger" aria-hidden="true"> *</span>}
      </label>
      {control}
      {error && (
        <div className="invalid-feedback" id={idError}>
          {error}
        </div>
      )}
    </div>
  )
}

export default Campo
