import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { GitBranch, Play, Pause, SkipForward, ArrowsClockwise, TrendUp } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'

interface Generation {
  number: number
  fitness: number
  phi: number
  mutations: number
  timestamp: number
}

interface Organism {
  id: string
  generation: number
  fitness: number
  dna: string
  alive: boolean
}

export function EvolutionSimulator() {
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState([1])
  const [populationSize, setPopulationSize] = useState([50])
  const [mutationRate, setMutationRate] = useState([0.15])
  const [selectionPressure, setSelectionPressure] = useState([0.5])
  const [elitism, setElitism] = useState(true)
  
  const [currentGeneration, setCurrentGeneration] = useState(0)
  const [generations, setGenerations] = useKV<Generation[]>('evolution-generations', [])
  const [population, setPopulation] = useState<Organism[]>([])
  const [bestFitness, setBestFitness] = useState(0)
  const [averageFitness, setAverageFitness] = useState(0)

  const initializePopulation = () => {
    const newPop: Organism[] = []
    for (let i = 0; i < populationSize[0]; i++) {
      newPop.push({
        id: `org-${i}`,
        generation: 0,
        fitness: Math.random(),
        dna: generateRandomDNA(),
        alive: true
      })
    }
    setPopulation(newPop)
    setCurrentGeneration(0)
    setGenerations([])
    toast.success(`Initialized population of ${populationSize[0]} organisms`)
  }

  const generateRandomDNA = () => {
    const bases = ['A', 'T', 'C', 'G']
    return Array.from({ length: 20 }, () => bases[Math.floor(Math.random() * bases.length)]).join('')
  }

  const evaluateFitness = (org: Organism): number => {
    const dnaScore = org.dna.split('').filter(b => b === 'G' || b === 'C').length / org.dna.length
    const coherenceBonus = Math.random() * 0.3
    return Math.min(1, dnaScore + coherenceBonus)
  }

  const evolveGeneration = () => {
    if (population.length === 0) {
      toast.error('Initialize population first')
      return
    }

    const evaluated = population.map(org => ({
      ...org,
      fitness: evaluateFitness(org)
    }))

    evaluated.sort((a, b) => b.fitness - a.fitness)

    const nextGen: Organism[] = []

    if (elitism) {
      const eliteCount = Math.floor(populationSize[0] * 0.1)
      nextGen.push(...evaluated.slice(0, eliteCount).map(org => ({
        ...org,
        generation: currentGeneration + 1
      })))
    }

    while (nextGen.length < populationSize[0]) {
      const parent1 = selectParent(evaluated)
      const parent2 = selectParent(evaluated)
      const child = crossover(parent1, parent2)
      const mutated = mutate(child, mutationRate[0])
      nextGen.push({
        ...mutated,
        generation: currentGeneration + 1
      })
    }

    const newGen: Generation = {
      number: currentGeneration + 1,
      fitness: Math.max(...nextGen.map(o => o.fitness)),
      phi: 2.0 + Math.random() * 0.5,
      mutations: Math.floor(mutationRate[0] * populationSize[0]),
      timestamp: Date.now()
    }

    setPopulation(nextGen)
    setCurrentGeneration(prev => prev + 1)
    setBestFitness(newGen.fitness)
    setAverageFitness(nextGen.reduce((sum, o) => sum + o.fitness, 0) / nextGen.length)
    
    setGenerations(current => {
      const updated = [...(current || []), newGen]
      return updated.slice(-100)
    })
  }

  const selectParent = (pop: Organism[]): Organism => {
    const tournamentSize = Math.max(2, Math.floor(pop.length * selectionPressure[0]))
    const tournament = Array.from({ length: tournamentSize }, () => 
      pop[Math.floor(Math.random() * pop.length)]
    )
    return tournament.reduce((best, curr) => curr.fitness > best.fitness ? curr : best)
  }

  const crossover = (parent1: Organism, parent2: Organism): Organism => {
    const crossPoint = Math.floor(Math.random() * parent1.dna.length)
    const childDNA = parent1.dna.slice(0, crossPoint) + parent2.dna.slice(crossPoint)
    return {
      id: crypto.randomUUID(),
      generation: currentGeneration + 1,
      fitness: 0,
      dna: childDNA,
      alive: true
    }
  }

  const mutate = (org: Organism, rate: number): Organism => {
    const bases = ['A', 'T', 'C', 'G']
    const mutated = org.dna.split('').map(base => 
      Math.random() < rate ? bases[Math.floor(Math.random() * bases.length)] : base
    ).join('')
    return { ...org, dna: mutated }
  }

  useEffect(() => {
    if (!running) return

    const interval = setInterval(() => {
      evolveGeneration()
    }, 1000 / speed[0])

    return () => clearInterval(interval)
  }, [running, speed])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[var(--bio-green)]/20 to-accent/20 border border-[var(--bio-green)]/30">
                <GitBranch size={24} className="text-[var(--bio-green)]" weight="duotone" />
              </div>
              <div>
                <CardTitle>Evolution Simulator</CardTitle>
                <CardDescription>
                  Watch organisms evolve through natural selection
                </CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setRunning(!running)}
                variant={running ? "default" : "outline"}
                size="sm"
                className="gap-2"
              >
                {running ? <Pause size={16} /> : <Play size={16} />}
                {running ? 'Pause' : 'Run'}
              </Button>
              <Button
                onClick={evolveGeneration}
                variant="outline"
                size="sm"
                disabled={running}
                className="gap-2"
              >
                <SkipForward size={16} />
                Step
              </Button>
              <Button
                onClick={initializePopulation}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <ArrowsClockwise size={16} />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Generation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-mono text-accent">
                  {currentGeneration}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Best Fitness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-mono text-[var(--bio-green)]">
                  {bestFitness.toFixed(3)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg Fitness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-mono">
                  {averageFitness.toFixed(3)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Population
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-mono">
                  {population.length}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-sm">Fitness Evolution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 relative border border-border rounded-lg overflow-hidden">
                  <svg width="100%" height="100%" className="absolute inset-0">
                    <defs>
                      <linearGradient id="fitnessGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="oklch(0.65 0.18 145)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="oklch(0.65 0.18 145)" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {generations && generations.length > 1 && (
                      <>
                        <polyline
                          fill="url(#fitnessGradient)"
                          stroke="none"
                          points={
                            generations.map((g, i) => {
                              const x = (i / (generations.length - 1)) * 100
                              const y = 100 - g.fitness * 100
                              return `${x}%,${y}%`
                            }).join(' ') + ` 100%,100% 0%,100%`
                          }
                        />
                        <polyline
                          fill="none"
                          stroke="oklch(0.65 0.18 145)"
                          strokeWidth="2"
                          points={
                            generations.map((g, i) => {
                              const x = (i / (generations.length - 1)) * 100
                              const y = 100 - g.fitness * 100
                              return `${x}%,${y}%`
                            }).join(' ')
                          }
                        />
                      </>
                    )}
                  </svg>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Evolution Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Population Size</Label>
                    <span className="text-sm text-muted-foreground">{populationSize[0]}</span>
                  </div>
                  <Slider
                    value={populationSize}
                    onValueChange={setPopulationSize}
                    min={10}
                    max={200}
                    step={10}
                    disabled={running}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Mutation Rate</Label>
                    <span className="text-sm text-muted-foreground">{mutationRate[0].toFixed(2)}</span>
                  </div>
                  <Slider
                    value={mutationRate}
                    onValueChange={setMutationRate}
                    min={0.01}
                    max={0.5}
                    step={0.01}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Selection Pressure</Label>
                    <span className="text-sm text-muted-foreground">{selectionPressure[0].toFixed(2)}</span>
                  </div>
                  <Slider
                    value={selectionPressure}
                    onValueChange={setSelectionPressure}
                    min={0.1}
                    max={1.0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Evolution Speed</Label>
                    <span className="text-sm text-muted-foreground">{speed[0]}x</span>
                  </div>
                  <Slider
                    value={speed}
                    onValueChange={setSpeed}
                    min={0.5}
                    max={10}
                    step={0.5}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Label htmlFor="elitism">Elitism</Label>
                  <Switch
                    id="elitism"
                    checked={elitism}
                    onCheckedChange={setElitism}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendUp className="text-accent" size={20} />
            Top Organisms
          </CardTitle>
          <CardDescription>
            Fittest individuals in current generation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-80">
            <div className="space-y-2">
              {population
                .sort((a, b) => b.fitness - a.fitness)
                .slice(0, 20)
                .map((org, idx) => (
                  <div
                    key={org.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-12 justify-center">
                        #{idx + 1}
                      </Badge>
                      <div>
                        <div className="font-mono text-sm">{org.dna}</div>
                        <div className="text-xs text-muted-foreground">
                          Generation {org.generation}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm font-semibold">
                          {org.fitness.toFixed(3)}
                        </div>
                        <Progress value={org.fitness * 100} className="w-20 h-1.5" />
                      </div>
                      {idx === 0 && (
                        <Badge className="bg-[var(--bio-green)] text-background">
                          Best
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
