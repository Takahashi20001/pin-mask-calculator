import type { KeypadDigit, Operator } from '../types'

type RandomKeypadProps = {
  digits: KeypadDigit[]
  onDigitPress: (digit: string) => void
  onOperatorPress: (operator: Operator) => void
  onEqualsPress: () => void
  onDeletePress: () => void
  onResetPress: () => void
}

const operators: Operator[] = ['+', '-', '×', '÷']

function RandomKeypad({
  digits,
  onDigitPress,
  onOperatorPress,
  onEqualsPress,
  onDeletePress,
  onResetPress,
}: RandomKeypadProps) {
  return (
    <section className="panel keypad-panel">
      <div className="digit-grid">
        {digits.map((digit) => (
          <button
            key={digit.value}
            type="button"
            className="key key-digit"
            style={{ width: `${digit.width}px`, height: `${digit.height}px` }}
            onClick={() => onDigitPress(digit.value)}
          >
            {digit.value}
          </button>
        ))}
      </div>

      <div className="action-grid">
        {operators.map((operator) => (
          <button
            key={operator}
            type="button"
            className="key key-operator"
            onClick={() => onOperatorPress(operator)}
          >
            {operator}
          </button>
        ))}
        <button type="button" className="key key-subtle" onClick={onDeletePress}>
          削除
        </button>
        <button type="button" className="key key-equals" onClick={onEqualsPress}>
          =
        </button>
        <button type="button" className="key key-reset" onClick={onResetPress}>
          リセット
        </button>
      </div>
    </section>
  )
}

export default RandomKeypad
