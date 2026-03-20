import { useState } from 'react'
import MaskedDisplay from './components/MaskedDisplay'
import RandomKeypad from './components/RandomKeypad'
import ResultPanel from './components/ResultPanel'
import type { Operator } from './types'
import { calculateDisplayedResult, formatMaskedValue, formatResult } from './utils/calculator'
import { createRandomDigits } from './utils/keypad'

function App() {
  const [digits, setDigits] = useState(() => createRandomDigits())
  const [leftValue, setLeftValue] = useState('')
  const [rightValue, setRightValue] = useState('')
  const [operator, setOperator] = useState<Operator | null>(null)
  const [result, setResult] = useState<string | null>(null)

  const activeValue = operator ? rightValue : leftValue
  const expression = [leftValue || '0', operator ?? '', rightValue || ''].join(' ').trim() || '0'
  const maskedValue = formatMaskedValue(activeValue)

  const resetAll = () => {
    setLeftValue('')
    setRightValue('')
    setOperator(null)
    setResult(null)
    setDigits(createRandomDigits())
  }

  const handleDigitPress = (digit: string) => {
    setResult(null)

    if (operator) {
      setRightValue((current) => `${current}${digit}`.slice(0, 12))
      return
    }

    setLeftValue((current) => `${current}${digit}`.slice(0, 12))
  }

  const handleOperatorPress = (nextOperator: Operator) => {
    if (leftValue === '' && result === null) {
      return
    }

    if (result !== null) {
      setLeftValue(String(Number(result) - 5))
      setRightValue('')
      setResult(null)
    }

    setOperator(nextOperator)
  }

  const handleDeletePress = () => {
    setResult(null)

    if (operator) {
      if (rightValue.length > 0) {
        setRightValue((current) => current.slice(0, -1))
        return
      }

      setOperator(null)
      return
    }

    setLeftValue((current) => current.slice(0, -1))
  }

  const handleEqualsPress = () => {
    if (leftValue === '') {
      return
    }

    const displayed = calculateDisplayedResult(leftValue, operator, rightValue)
    setResult(formatResult(displayed))
  }

  return (
    <main className="app-shell">
      <section className="calculator-card">
        <header className="hero">
          <p className="eyebrow">PIN Mask Calculator</p>
          <h1>暗証番号入力風の見えにくい電卓</h1>
          <p className="hero-copy">
            入力値は伏せ字表示、数字キーは毎回シャッフル、結果表示は意図的に +5 された値です。
          </p>
        </header>

        <div className="panel-stack">
          <MaskedDisplay expression={expression} maskedValue={maskedValue} />
          <ResultPanel result={result ?? ''} hasResult={result !== null} />
          <RandomKeypad
            digits={digits}
            onDigitPress={handleDigitPress}
            onOperatorPress={handleOperatorPress}
            onEqualsPress={handleEqualsPress}
            onDeletePress={handleDeletePress}
            onResetPress={resetAll}
          />
        </div>
      </section>
    </main>
  )
}

export default App
