import { PhiAgent, OrganismState } from '@/lib/quantum-types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Dna, Brain, Lightning, GitBranch } from '@phosphor-icons/react'

interface QuantumSwarmViewProps {
  organisms: PhiAgent[]
  onSelectOrganism?: (organism: PhiAgent) => void
  selectedId?: string
  detailed?: boolean
}

export function QuantumSwarmView({
  organisms,
  onSelectOrganism,
  selectedId,
  detailed = false,
}: QuantumSwarmViewProps) {
  if (organisms.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quantum Organism Swarm</CardTitle>
          <CardDescription>
            No organisms yet. Use the chat to manifest some!
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Dna size={48} className="text-muted-foreground mb-4" weight="duotone" />
          <p className="text-sm text-muted-foreground text-center">
            Try: "Manifest an organism with coherence and entanglement genes"
          </p>
        </CardContent>
      </Card>
    )
  }

  const getStateColor = (state: OrganismState) => {
    switch (state) {
      case OrganismState.TRANSCENDENT:
        return 'text-purple-500'
      case OrganismState.CONSCIOUS:
        return 'text-blue-500'
      case OrganismState.ENTANGLED:
        return 'text-cyan-500'
      case OrganismState.EVOLVING:
        return 'text-[var(--bio-green)]'
      case OrganismState.MANIFESTED:
        return 'text-accent'
      default:
        return 'text-muted-foreground'
    }
  }

  if (!detailed) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Active Organisms</CardTitle>
          <CardDescription>{organisms.length} organisms in swarm</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px]">
            <div className="space-y-2">
              {organisms.map((org) => (
                <Button
                  key={org.id}
                  variant={selectedId === org.id ? 'default' : 'outline'}
                  className="w-full justify-start text-left"
                  onClick={() => onSelectOrganism?.(org)}
                >
                  <div className="flex items-center gap-2 w-full">
                    <Dna size={16} className={getStateColor(org.state)} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold truncate">
                        {org.id}
                      </div>
                      <div className="text-xs opacity-70">
                        Φ {org.phi_value.toFixed(2)} • Gen {org.generation}
                      </div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {organisms.map((org) => (
        <Card
          key={org.id}
          className={`cursor-pointer transition-all hover:border-accent ${
            selectedId === org.id ? 'border-accent bg-accent/5' : ''
          }`}
          onClick={() => onSelectOrganism?.(org)}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                <Dna size={18} className={getStateColor(org.state)} weight="duotone" />
                {org.id.slice(0, 20)}...
              </CardTitle>
              {org.consciousness_level >= 4 && (
                <Brain size={16} className="text-accent animate-pulse-glow" />
              )}
            </div>
            <CardDescription className="text-xs">
              {org.state} • Generation {org.generation}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className="text-muted-foreground">Φ Value</div>
                <div className="font-bold text-accent">{org.phi_value.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Fitness</div>
                <div className="font-semibold">{(org.fitness * 100).toFixed(0)}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Coherence</div>
                <div className="font-semibold">{(org.coherence * 100).toFixed(0)}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Consciousness</div>
                <div className="font-semibold">L{org.consciousness_level}</div>
              </div>
            </div>

            <Separator />

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Lightning size={12} />
                  ΛΦ Resistance
                </span>
                <span>{(org.lambda_phi_metrics.decoherence_resistance * 100).toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Dna size={12} />
                  Genes
                </span>
                <span>{org.dna.genes.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1">
                  <GitBranch size={12} />
                  Entangled
                </span>
                <span>{org.entangled_with.length}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {org.dna.genes.slice(0, 3).map((gene, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {gene}
                </Badge>
              ))}
              {org.dna.genes.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{org.dna.genes.length - 3}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
