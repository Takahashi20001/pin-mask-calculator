import type { KeypadDigit } from '../types'

const shuffle = <T,>(items: T[]) => {
  const copied = [...items]

  for (let index = copied.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copied[index], copied[randomIndex]] = [copied[randomIndex], copied[index]]
  }

  return copied
}

export const createRandomDigits = (): KeypadDigit[] => {
  return shuffle(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']).map((value) => ({
    value,
    width: 72 + Math.floor(Math.random() * 28),
    height: 60 + Math.floor(Math.random() * 24),
  }))
}
