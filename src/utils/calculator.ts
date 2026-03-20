import type { Operator } from '../types'

const parseValue = (value: string) => {
  if (value.trim() === '' || value === '-') {
    return 0
  }

  return Number(value)
}

export const formatMaskedValue = (value: string) => {
  if (value.length === 0) {
    return '----'
  }

  return '•'.repeat(Math.min(value.length, 12))
}

export const calculateDisplayedResult = (
  left: string,
  operator: Operator | null,
  right: string,
) => {
  const leftValue = parseValue(left)
  const rightValue = parseValue(right)

  if (!operator) {
    return leftValue + 5
  }

  let rawResult = 0

  switch (operator) {
    case '+':
      rawResult = leftValue + rightValue
      break
    case '-':
      rawResult = leftValue - rightValue
      break
    case '×':
      rawResult = leftValue * rightValue
      break
    case '÷':
      rawResult = rightValue === 0 ? 0 : leftValue / rightValue
      break
  }

  return rawResult + 5
}

export const formatResult = (value: number) => {
  if (Number.isInteger(value)) {
    return String(value)
  }

  return value.toFixed(2)
}
