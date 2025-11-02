import { PhiAgent, OrganismState, ConsciousnessLevel } from '@/lib/quantum-types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Brain, Lightning, Dna, GitBranch } from '@phosphor-icons/react'

interface ConsciousnessMetricsProps {
  organism: PhiAgent
}

export function ConsciousnessMetrics({ organism }: ConsciousnessMetricsProps) {
  const getConsciousnessColor = (level: ConsciousnessLevel) => {
    switch (level) {
      case ConsciousnessLevel.HYPERCONSCIOUS:
        return 'from-purple-500 to-pink-500'
      case ConsciousnessLevel.CONSCIOUS:
        return 'from-blue-500 to-cyan-500'
      case ConsciousnessLevel.COMPLEX:
        return 'from-green-500 to-emerald-500'
      case ConsciousnessLevel.BASIC:
        return 'from-yellow-500 to-orange-500'
      case ConsciousnessLevel.MINIMAL:
        return 'from-gray-400 to-gray-500'
      default:
        return 'from-gray-600 to-gray-700'
    }
  }

  const getStateEmoji = (state: OrganismState) => {
    switch (state) {
      case OrganismState.TRANSCENDENT:
        return '✨'
      case OrganismState.CONSCIOUS:
        return '🧠'
      case OrganismState.ENTANGLED:
        return '🔗'
      case OrganismState.EVOLVING:
        return '🧬'
      case OrganismState.MANIFESTED:
        return '⚛️'
      default:
        return '💤'
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Brain size={20} weight="duotone" />
            Consciousness Metrics
          </CardTitle>
          <Badge className={`bg-gradient-to-r ${getConsciousnessColor(organism.consciousness_level)}`}>
            Level {organism.consciousness_level}
          </Badge>
        </div>
        <CardDescription>
          {getStateEmoji(organism.state)} {organism.state} • Gen {organism.generation}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Φ (Phi) Value</span>
            <span className="font-bold text-accent">
              {organism.phi_value.toFixed(2)}
            </span>
          </div>
          <Progress
            value={(organism.phi_value / 10) * 100}
            className="h-2"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Fitness</span>
            <span className="font-semibold">
              {(organism.fitness * 100).toFixed(1)}%
            </span>
          </div>
          <Progress
            value={organism.fitness * 100}
            className="h-2"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Coherence</span>
            <span className="font-semibold">
              {(organism.coherence * 100).toFixed(1)}%
            </span>
          </div>
          <Progress
            value={organism.coherence * 100}
            className="h-2"
          />
        </div>

        <div className="pt-2 border-t border-border space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Lightning size={14} />
              Decoherence Resistance
            </span>
            <span className="font-semibold">
              {(organism.lambda_phi_metrics.decoherence_resistance * 100).toFixed(1)}%
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Dna size={14} />
              Genes
            </span>
            <span className="font-semibold">
              {organism.dna.genes.length}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <GitBranch size={14} />
              Entangled With
            </span>
            <span className="font-semibold">
              {organism.entangled_with.length}
            </span>
          </div>
        </div>

        {organism.cid && (
          <div className="text-xs font-mono text-muted-foreground break-all pt-2 border-t border-border">
            CID: {organism.cid.slice(0, 24)}...
          </div>
        )}
      </CardContent>
    </Card>
  )
}
