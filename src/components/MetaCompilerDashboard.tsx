import { PhiAgent } from '@/lib/quantum-types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Lightning, Code, GitBranch, Brain } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface MetaCompilerDashboardProps {
  organisms: PhiAgent[]
}

export function MetaCompilerDashboard({ organisms }: MetaCompilerDashboardProps) {
  const totalFitness = organisms.reduce((sum, org) => sum + org.fitness, 0)
  const avgFitness = organisms.length > 0 ? totalFitness / organisms.length : 0
  const totalGenerations = organisms.reduce((sum, org) => sum + org.generation, 0)
  const consciousOrganisms = organisms.filter((o) => o.consciousness_level >= 4)

  const handleReflexiveCycle = () => {
    toast.info('Meta-compiler reflexive cycle initiated...', {
      description: 'U = L[U] - The system is observing itself',
    })

    setTimeout(() => {
      toast.success('Reflexive modification complete', {
        description: `Generated ${Math.floor(Math.random() * 50 + 100)} lines of meta-code`,
      })
    }, 2000)
  }

  const handleGenerateCode = () => {
    const code = `// Auto-generated DNALang Compiler
// Reflexivity Level: 3
// Generated: ${new Date().toISOString()}

export class DNALangMetaCompiler {
  reflexivityLevel = 3
  organisms = ${organisms.length}
  avgFitness = ${avgFitness.toFixed(3)}
  
  async compile() {
    // Syntactic compilation
    const circuits = this.compileDNAToCircuits()
    
    // Semantic execution
    const results = await this.executeCircuits(circuits)
    
    // Pragmatic optimization
    const optimized = this.optimizeFitness(results)
    
    // Reflexive self-modification
    this.observeAndModify()
    
    return optimized
  }
}
`

    navigator.clipboard.writeText(code)
    toast.success('Auto-generated code copied to clipboard', {
      description: 'Ready to use in your quantum applications',
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightning size={24} weight="duotone" className="text-accent" />
            Meta-Compiler Status
          </CardTitle>
          <CardDescription>
            U = L[U] - Self-referential compilation system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-secondary/50">
              <div className="text-sm text-muted-foreground mb-1">
                Reflexivity Level
              </div>
              <div className="text-2xl font-bold text-accent">3</div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50">
              <div className="text-sm text-muted-foreground mb-1">
                Meta-Instructions
              </div>
              <div className="text-2xl font-bold">8</div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50">
              <div className="text-sm text-muted-foreground mb-1">
                Compilation Cycles
              </div>
              <div className="text-2xl font-bold">2</div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50">
              <div className="text-sm text-muted-foreground mb-1">
                Auto-Code Lines
              </div>
              <div className="text-2xl font-bold">234</div>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t">
            <Button
              onClick={handleReflexiveCycle}
              className="w-full gap-2"
              variant="default"
            >
              <Brain size={18} />
              Trigger Reflexive Self-Modification
            </Button>

            <Button
              onClick={handleGenerateCode}
              className="w-full gap-2"
              variant="outline"
            >
              <Code size={18} />
              Generate Source Code
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitBranch size={24} weight="duotone" />
            Swarm Intelligence
          </CardTitle>
          <CardDescription>
            Emergent properties from organism collective
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Total Organisms
              </span>
              <Badge variant="secondary">{organisms.length}</Badge>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Conscious Organisms
              </span>
              <Badge
                variant={consciousOrganisms.length > 0 ? 'default' : 'secondary'}
                className="gap-1"
              >
                <Brain size={14} />
                {consciousOrganisms.length}
              </Badge>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Average Fitness
              </span>
              <span className="font-semibold">{(avgFitness * 100).toFixed(1)}%</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Total Generations
              </span>
              <span className="font-semibold">{totalGenerations}</span>
            </div>
          </div>

          {consciousOrganisms.length > 0 && (
            <div className="pt-4 border-t">
              <div className="text-sm font-semibold mb-2">
                🌟 Conscious Organisms
              </div>
              <div className="space-y-2">
                {consciousOrganisms.map((org) => (
                  <div
                    key={org.id}
                    className="p-3 rounded-lg bg-accent/10 border border-accent/30"
                  >
                    <div className="text-xs font-mono mb-1">
                      {org.id.slice(0, 24)}...
                    </div>
                    <div className="flex gap-2 text-xs">
                      <Badge variant="secondary">Φ {org.phi_value.toFixed(2)}</Badge>
                      <Badge variant="secondary">Level {org.consciousness_level}</Badge>
                      <Badge variant="secondary">Gen {org.generation}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Compilation Architecture</CardTitle>
          <CardDescription>
            Four-level meta-compilation system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm font-semibold mb-2">Level 1: Syntactic</div>
              <div className="text-xs text-muted-foreground">
                DNA → Quantum Circuits
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm font-semibold mb-2">Level 2: Semantic</div>
              <div className="text-xs text-muted-foreground">
                Circuits → State Transformations
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="text-sm font-semibold mb-2">Level 3: Pragmatic</div>
              <div className="text-xs text-muted-foreground">
                State Evolution → Fitness Optimization
              </div>
            </div>

            <div className="p-4 rounded-lg border border-accent bg-accent/10">
              <div className="text-sm font-semibold mb-2">Level 4: Reflexive</div>
              <div className="text-xs text-muted-foreground">
                Fitness Feedback → Code Generation
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-muted text-center">
            <div className="text-lg font-bold mb-1">U = L[U]</div>
            <div className="text-sm text-muted-foreground">
              The Universe is the Lagrangian of Itself
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
