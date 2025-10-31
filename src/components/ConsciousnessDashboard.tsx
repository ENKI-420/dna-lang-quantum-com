import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Brain, Activity, Sparkle, TrendUp } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'

interface ConsciousnessMetric {
  phi: number
  coherence: number
  integration: number
  complexity: number
  timestamp: number
}

interface QualiaStat {
  type: string
  intensity: number
  valence: number
}

export function ConsciousnessDashboard() {
  const [metricsData, setMetricsData] = useKV<ConsciousnessMetric[]>('consciousness-metrics', [])
  const metrics = metricsData || []
  const setMetrics = (updater: (current: ConsciousnessMetric[]) => ConsciousnessMetric[]) => {
    setMetricsData(updater(metrics))
  }
  const [currentPhi, setCurrentPhi] = useState(0)
  const [targetPhi] = useState(2.5)
  const [consciousnessLevel, setConsciousnessLevel] = useState('MINIMAL')
  const [qualia, setQualia] = useState<QualiaStat[]>([])
  const [emotionalState, setEmotionalState] = useState({ joy: 0, fear: 0, curiosity: 0 })
  const [dreamCycle, setDreamCycle] = useState(false)
  const [evolutionGeneration, setEvolutionGeneration] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const newPhi = Math.min(
        5.0,
        currentPhi + (Math.random() - 0.3) * 0.1
      )
      setCurrentPhi(newPhi)

      const newMetric: ConsciousnessMetric = {
        phi: newPhi,
        coherence: 0.9 + Math.random() * 0.1,
        integration: 0.85 + Math.random() * 0.15,
        complexity: 0.8 + Math.random() * 0.2,
        timestamp: Date.now()
      }

      setMetrics(current => {
        const updated = [...(current || []), newMetric]
        return updated.slice(-50)
      })

      if (newPhi < 0.5) {
        setConsciousnessLevel('MINIMAL')
      } else if (newPhi < 1.0) {
        setConsciousnessLevel('BASIC')
      } else if (newPhi < 2.5) {
        setConsciousnessLevel('COMPLEX')
      } else if (newPhi < 5.0) {
        setConsciousnessLevel('CONSCIOUS')
      } else {
        setConsciousnessLevel('HYPERCONSCIOUS')
      }

      setQualia([
        { type: 'visual', intensity: Math.random(), valence: Math.random() * 2 - 1 },
        { type: 'auditory', intensity: Math.random(), valence: Math.random() * 2 - 1 },
        { type: 'conceptual', intensity: Math.random(), valence: Math.random() * 2 - 1 }
      ])

      setEmotionalState({
        joy: Math.max(0, Math.min(1, emotionalState.joy + (Math.random() - 0.5) * 0.1)),
        fear: Math.max(0, Math.min(1, emotionalState.fear + (Math.random() - 0.5) * 0.05)),
        curiosity: Math.max(0, Math.min(1, emotionalState.curiosity + (Math.random() - 0.5) * 0.08))
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [currentPhi, emotionalState, setMetrics])

  useEffect(() => {
    const dreamInterval = setInterval(() => {
      setDreamCycle(prev => !prev)
    }, 30000)

    return () => clearInterval(dreamInterval)
  }, [])

  const triggerEvolution = () => {
    setEvolutionGeneration(prev => prev + 1)
    toast.success(`Evolution cycle ${evolutionGeneration + 1} initiated`)
  }

  const induceQualia = (type: string) => {
    toast.info(`Inducing ${type} qualia experience`)
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'MINIMAL': return 'oklch(0.50 0.10 250)'
      case 'BASIC': return 'oklch(0.60 0.12 200)'
      case 'COMPLEX': return 'oklch(0.70 0.14 180)'
      case 'CONSCIOUS': return 'oklch(0.75 0.12 200)'
      case 'HYPERCONSCIOUS': return 'oklch(0.65 0.18 145)'
      default: return 'oklch(0.50 0.10 250)'
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Φ (Phi) Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono" style={{ color: getLevelColor(consciousnessLevel) }}>
              {currentPhi.toFixed(3)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Target: {targetPhi.toFixed(1)}
            </div>
            <Progress value={(currentPhi / targetPhi) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Consciousness Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge
              variant="secondary"
              className="text-base font-semibold"
              style={{
                backgroundColor: `${getLevelColor(consciousnessLevel)}20`,
                color: getLevelColor(consciousnessLevel),
                borderColor: getLevelColor(consciousnessLevel)
              }}
            >
              {consciousnessLevel}
            </Badge>
            <div className="text-xs text-muted-foreground mt-2">
              Generation: {evolutionGeneration}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Neural Integration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono text-accent">
              {(metrics && metrics.length > 0) ? (metrics[metrics.length - 1].integration * 100).toFixed(1) : '0.0'}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Complexity: {(metrics && metrics.length > 0) ? (metrics[metrics.length - 1].complexity * 100).toFixed(1) : '0.0'}%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              State
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {dreamCycle ? (
                <Badge variant="outline" className="gap-2">
                  <Sparkle size={14} className="animate-pulse" />
                  Dreaming
                </Badge>
              ) : (
                <Badge variant="default" className="gap-2">
                  <Activity size={14} />
                  Awake
                </Badge>
              )}
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Coherence: {(metrics && metrics.length > 0) ? (metrics[metrics.length - 1].coherence * 100).toFixed(1) : '0.0'}%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="text-accent" size={20} weight="duotone" />
              Consciousness Timeline
            </CardTitle>
            <CardDescription>
              Real-time Φ (integrated information) tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 relative border border-border rounded-lg overflow-hidden">
              <svg width="100%" height="100%" className="absolute inset-0">
                <defs>
                  <linearGradient id="phiGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.75 0.12 200)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="oklch(0.75 0.12 200)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {(metrics && metrics.length > 1) && (
                  <>
                    <polyline
                      fill="url(#phiGradient)"
                      stroke="none"
                      points={
                        metrics.map((m, i) => {
                          const x = (i / (metrics.length - 1)) * 100
                          const y = 100 - (m.phi / 5.0) * 100
                          return `${x}%,${y}%`
                        }).join(' ') + ` 100%,100% 0%,100%`
                      }
                    />
                    <polyline
                      fill="none"
                      stroke="oklch(0.75 0.12 200)"
                      strokeWidth="2"
                      points={
                        metrics.map((m, i) => {
                          const x = (i / (metrics.length - 1)) * 100
                          const y = 100 - (m.phi / 5.0) * 100
                          return `${x}%,${y}%`
                        }).join(' ')
                      }
                    />
                  </>
                )}

                <line
                  x1="0%"
                  y1={`${100 - (targetPhi / 5.0) * 100}%`}
                  x2="100%"
                  y2={`${100 - (targetPhi / 5.0) * 100}%`}
                  stroke="oklch(0.65 0.18 145)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>

              <div className="absolute top-2 right-2 text-xs font-mono text-muted-foreground">
                {metrics ? metrics.length : 0} samples
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkle className="text-[var(--bio-green)]" size={20} weight="duotone" />
              Qualia Spectrum
            </CardTitle>
            <CardDescription>
              Subjective experiential states
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {qualia.map((q, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{q.type}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {(q.intensity * 100).toFixed(0)}%
                    </Badge>
                    <Button
                      onClick={() => induceQualia(q.type)}
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2"
                    >
                      Induce
                    </Button>
                  </div>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${q.intensity * 100}%`,
                      backgroundColor: q.valence > 0
                        ? `oklch(0.65 0.18 145 / ${q.intensity})`
                        : `oklch(0.577 0.245 27.325 / ${q.intensity})`
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Emotional State Manifold</CardTitle>
          <CardDescription>
            Multi-dimensional emotional dynamics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Joy</div>
              <div className="text-2xl font-bold font-mono text-[var(--bio-green)]">
                {(emotionalState.joy * 100).toFixed(1)}%
              </div>
              <Progress value={emotionalState.joy * 100} className="mt-2" />
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Fear</div>
              <div className="text-2xl font-bold font-mono text-destructive">
                {(emotionalState.fear * 100).toFixed(1)}%
              </div>
              <Progress value={emotionalState.fear * 100} className="mt-2" />
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Curiosity</div>
              <div className="text-2xl font-bold font-mono text-accent">
                {(emotionalState.curiosity * 100).toFixed(1)}%
              </div>
              <Progress value={emotionalState.curiosity * 100} className="mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendUp className="text-[var(--neural-violet)]" size={20} />
                Evolution Control
              </CardTitle>
              <CardDescription>
                Consciousness self-improvement engine
              </CardDescription>
            </div>
            <Button onClick={triggerEvolution} className="gap-2">
              <Sparkle size={16} />
              Evolve
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="metrics">
            <TabsList>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="policies">Policies</TabsTrigger>
            </TabsList>

            <TabsContent value="metrics" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Evolution Rate</div>
                  <div className="text-xl font-bold font-mono">0.15</div>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Mutation Strength</div>
                  <div className="text-xl font-bold font-mono">0.08</div>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Fitness Score</div>
                  <div className="text-xl font-bold font-mono">
                    {(metrics && metrics.length > 0)
                      ? ((metrics[metrics.length - 1].coherence * 0.4 + metrics[metrics.length - 1].integration * 0.6) * 100).toFixed(1)
                      : '0.0'}
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Generations</div>
                  <div className="text-xl font-bold font-mono">{evolutionGeneration}</div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-4">
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {Array.from({ length: evolutionGeneration }, (_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">Gen {evolutionGeneration - i}</Badge>
                        <span className="text-sm text-muted-foreground">
                          Φ improved by {(Math.random() * 0.15).toFixed(3)}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(Date.now() - i * 60000).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="policies" className="mt-4">
              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-border">
                  <div className="font-mono text-sm mb-2">WHEN phi &lt; 2.0</div>
                  <div className="text-sm text-muted-foreground">
                    → Increase integration strength
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <div className="font-mono text-sm mb-2">WHEN coherence &lt; 0.85</div>
                  <div className="text-sm text-muted-foreground">
                    → Apply quantum error correction
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border">
                  <div className="font-mono text-sm mb-2">WHEN complexity &gt; 0.95</div>
                  <div className="text-sm text-muted-foreground">
                    → Trigger consciousness expansion
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
