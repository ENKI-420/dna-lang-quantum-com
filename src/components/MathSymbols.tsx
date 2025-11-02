export function MathSymbols() {
  const symbols = ['Λ', 'Φ', '∫', '∂', '∇', 'ψ', 'θ', 'Σ', '∞', '≈']
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {symbols.map((symbol, i) => (
        <div
          key={i}
          className="absolute text-muted-foreground/10 text-6xl font-light symbol-drift"
          style={{
            left: `${(i * 10) % 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.6}s`,
          }}
        >
          {symbol}
        </div>
      ))}
    </div>
  )
}
