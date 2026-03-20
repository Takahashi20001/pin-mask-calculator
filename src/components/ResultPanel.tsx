type ResultPanelProps = {
  result: string
  hasResult: boolean
}

function ResultPanel({ result, hasResult }: ResultPanelProps) {
  return (
    <section className="panel result-panel" aria-live="polite">
      <p className="display-label">表示結果</p>
      <div className="result-output">{hasResult ? result : '--'}</div>
      <p className="result-note">本来の計算結果ではなく、常に +5 された値を表示します。</p>
    </section>
  )
}

export default ResultPanel
