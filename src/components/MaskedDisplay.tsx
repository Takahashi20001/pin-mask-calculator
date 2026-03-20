type MaskedDisplayProps = {
  expression: string
  maskedValue: string
}

function MaskedDisplay({ expression, maskedValue }: MaskedDisplayProps) {
  return (
    <section className="panel display-panel" aria-label="masked input display">
      <p className="display-label">入力中の数値</p>
      <div className="masked-output">{maskedValue}</div>
      <p className="expression-hint">{expression}</p>
    </section>
  )
}

export default MaskedDisplay
