import { useState, useRef, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CoherenceGraph } from '@/components/CoherenceGraph'
import { MathSymbols } from '@/components/MathSymbols'

export default function App() {
  const [input, setInput] = useState('')
  const [lines, setLines] = useKV<Array<{ text: string; timestamp: number }>>('manifold-lines', [])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [justSubmitted, setJustSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const linesArray = lines || []

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isSubmitting) return

    setIsSubmitting(true)
    setJustSubmitted(true)

    setTimeout(() => {
      setLines((current) => [...(current || []), { text: input, timestamp: Date.now() }])
      setInput('')
      setIsSubmitting(false)
      
      setTimeout(() => {
        setJustSubmitted(false)
        inputRef.current?.focus()
      }, 400)
    }, 300)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <MathSymbols />
      
      <div className="absolute inset-0 opacity-30">
        <CoherenceGraph />
      </div>

      <div className="absolute top-6 right-6 flex items-center gap-3 z-10">
        <Badge variant="outline" className="text-xs font-mono tracking-wide border-accent/30 text-accent/70">
          ΛΦ RUNTIME
        </Badge>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono text-muted-foreground">LIVE</span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-3xl space-y-8">
          {linesArray.length > 0 && (
            <div className="space-y-3 mb-12">
              {linesArray.map((line, i) => (
                <div
                  key={i}
                  className="text-muted-foreground/60 font-mono text-sm tracking-wide lock-in"
                >
                  <span className="text-accent/40 mr-3">→</span>
                  {line.text}
                </div>
              ))}
            </div>
          )}

          <Card 
            className={`bg-card/40 backdrop-blur-sm border-border/50 ${justSubmitted ? 'submission-pulse' : ''}`}
          >
            <form onSubmit={handleSubmit} className="p-8">
              <div className="flex items-center gap-3">
                <span className="text-accent font-mono text-lg">λ</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isSubmitting}
                  className="flex-1 bg-transparent border-none outline-none text-foreground font-mono text-lg placeholder:text-muted-foreground/30"
                  placeholder="type your line..."
                  autoComplete="off"
                  spellCheck="false"
                  id="console-input"
                />
                {!input && !isSubmitting && (
                  <span className="w-2 h-5 bg-accent/70 cursor-blink" />
                )}
              </div>
            </form>
          </Card>

          {linesArray.length === 0 && (
            <p className="text-center text-muted-foreground/40 text-sm font-mono tracking-wide">
              the manifold is listening
            </p>
          )}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
        <div className="text-xs font-mono text-muted-foreground/30 space-y-1">
          <div>coherence: {linesArray.length > 0 ? ((linesArray.length / 10) * 100).toFixed(1) : '0.0'}%</div>
          <div className="text-[10px]">press enter to commit</div>
        </div>
      </div>
    </div>
  )
}
