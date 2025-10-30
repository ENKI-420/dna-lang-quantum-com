import { memo } from 'react'

interface SyntaxHighlighterProps {
  code: string
  className?: string
}

const keywords = [
  'ORGANISM', 'DNA', 'STATES', 'SENSES', 'ACTS', 'EVOLVE',
  'SENSE', 'ACT', 'IF', 'THEN', 'ELSE', 'FOR', 'EACH', 'IN',
  'MONITOR', 'INTERVAL', 'OUTPUT', 'SET', 'STATE', 'EXECUTE',
  'CALCULATE', 'AS', 'MEASURE', 'QUERY', 'APPLY', 'TO',
  'COMMIT_DNA', 'LLM_QUERY', 'WITH', 'PROMPT', 'STORE',
  'LOG_INFO', 'LOG_WARNING', 'LOG_ALERT', 'LOG_SUCCESS',
  'VALIDATE', 'SUBMIT', 'RETRIEVE', 'COLLECT', 'COMPILE',
  'DETECT', 'ANALYZE', 'PARSE', 'FORMAT', 'PUSH',
  'CONTAINS', 'IS', 'NOT', 'OR', 'AND', 'ANY', 'ALL',
  'INCREMENT', 'BY', 'RESET', 'ADD', 'APPEND', 'DENY'
]

const types = ['String', 'Float', 'Array', 'JSON', 'Boolean']

export const DNASyntaxHighlighter = memo(({ code, className = '' }: SyntaxHighlighterProps) => {
  const highlightCode = (text: string): React.ReactElement[] => {
    const lines = text.split('\n')
    
    return lines.map((line, lineIdx) => {
      const tokens: React.ReactElement[] = []
      let currentPos = 0
      
      const leadingSpaces = line.match(/^\s*/)?.[0] || ''
      if (leadingSpaces) {
        tokens.push(<span key={`space-${lineIdx}-0`}>{leadingSpaces}</span>)
        currentPos = leadingSpaces.length
      }
      
      const restOfLine = line.slice(currentPos)
      
      if (restOfLine.trim().startsWith('//')) {
        tokens.push(
          <span key={`comment-${lineIdx}`} className="text-muted-foreground italic">
            {restOfLine}
          </span>
        )
      } else {
        const parts = restOfLine.split(/(\s+|[{}(),;:[\]"']|->)/)
        
        parts.forEach((part, partIdx) => {
          if (!part) return
          
          if (keywords.includes(part)) {
            tokens.push(
              <span key={`kw-${lineIdx}-${partIdx}`} className="text-accent font-semibold">
                {part}
              </span>
            )
          } else if (types.includes(part)) {
            tokens.push(
              <span key={`type-${lineIdx}-${partIdx}`} className="text-[var(--neural-violet)]">
                {part}
              </span>
            )
          } else if (part.match(/^".*"$/)) {
            tokens.push(
              <span key={`str-${lineIdx}-${partIdx}`} className="text-[var(--bio-green)]">
                {part}
              </span>
            )
          } else if (part.match(/^[0-9.]+$/)) {
            tokens.push(
              <span key={`num-${lineIdx}-${partIdx}`} className="text-[var(--neural-violet)]">
                {part}
              </span>
            )
          } else if (part === '->') {
            tokens.push(
              <span key={`arrow-${lineIdx}-${partIdx}`} className="text-accent">
                {part}
              </span>
            )
          } else if (['{', '}', '(', ')', '[', ']'].includes(part)) {
            tokens.push(
              <span key={`bracket-${lineIdx}-${partIdx}`} className="text-muted-foreground">
                {part}
              </span>
            )
          } else {
            tokens.push(<span key={`text-${lineIdx}-${partIdx}`}>{part}</span>)
          }
        })
      }
      
      return (
        <div key={`line-${lineIdx}`} className="leading-relaxed">
          {tokens}
        </div>
      )
    })
  }
  
  return (
    <pre className={`font-mono text-sm overflow-x-auto ${className}`}>
      <code>{highlightCode(code)}</code>
    </pre>
  )
})

DNASyntaxHighlighter.displayName = 'DNASyntaxHighlighter'
