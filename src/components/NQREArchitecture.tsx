import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Play, Pause } from '@phosphor-icons/react'

export function NQREArchitecture() {
  const [isAnimating, setIsAnimating] = useState(true)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Negentropic Quantum Research Engine</CardTitle>
              <CardDescription className="mt-2">
                Three-tiered architecture for autonomous quantum experimentation
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAnimating(!isAnimating)}
              className="gap-2"
            >
              {isAnimating ? <Pause size={16} /> : <Play size={16} />}
              {isAnimating ? 'Pause' : 'Animate'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative min-h-[800px] bg-card/30 rounded-lg border border-border p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
              <div className="space-y-4">
                <div className="text-center">
                  <Badge className="mb-4">Tier 1: Core Organism</Badge>
                </div>
                
                <motion.div
                  animate={isAnimating ? { scale: [1, 1.02, 1] } : {}}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Card className="border-accent/30 bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">QuantumSwarm DNA</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
                        <span>Domain: quantum_computing</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--bio-green)]" />
                        <span>Evolution Rate: adaptive_high</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--neural-violet)]" />
                        <span>Target: coherence_max</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <Card className="border-accent/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-[var(--bio-green)]">EVOLVE Policies</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs space-y-1 text-muted-foreground">
                    <div>→ ProposeCircuitMutation</div>
                    <div>→ AdaptEvolutionRate</div>
                    <div>→ BarrenPlateauEscape</div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <Badge className="mb-4">Tier 2: Backend Integration</Badge>
                </div>

                <Card className="border-[var(--neural-violet)]/30 bg-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Quantum Backend</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <div className="text-muted-foreground">• IBM Quantum</div>
                    <div className="text-muted-foreground">• OCI Quantum</div>
                    <div className="text-muted-foreground">• QNetPro Simulator</div>
                  </CardContent>
                </Card>

                <Card className="border-[var(--neural-violet)]/30 bg-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Data Mesh</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <div className="text-muted-foreground">• Real-time Telemetry</div>
                    <div className="text-muted-foreground">• Decoherence Logs</div>
                    <div className="text-muted-foreground">• Entanglement Metrics</div>
                  </CardContent>
                </Card>

                <Card className="border-[var(--neural-violet)]/30 bg-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">LLM Engine</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <div className="text-muted-foreground">• spark.llm (GPT-4o)</div>
                    <div className="text-muted-foreground">• JSON Mode</div>
                    <div className="text-muted-foreground">• Grounded Search</div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <Badge className="mb-4">Tier 3: Auto-Advancement Loop</Badge>
                </div>

                <motion.div
                  animate={isAnimating ? { opacity: [0.5, 1, 0.5] } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                >
                  <Card className="border-accent/30 bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <span className="text-accent">SENSE</span>
                        <span className="text-xs text-muted-foreground">Phase 1</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <div>→ CoherenceMonitor</div>
                      <div>→ EntanglementMetrics</div>
                      <div>→ ErrorMetrics</div>
                      <div className="text-xs text-muted-foreground mt-2">
                        Measure Wasserstein cost
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  animate={isAnimating ? { opacity: [0.5, 1, 0.5] } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                >
                  <Card className="border-[var(--neural-violet)]/30 bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <span className="text-[var(--neural-violet)]">ACT</span>
                        <span className="text-xs text-muted-foreground">Phase 2</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <div>→ RunCircuit</div>
                      <div>→ DeployJob</div>
                      <div>→ TriggerDiagnosis</div>
                      <div className="text-xs text-muted-foreground mt-2">
                        Execute on quantum hardware
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  animate={isAnimating ? { opacity: [0.5, 1, 0.5] } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.4 }}
                >
                  <Card className="border-[var(--bio-green)]/30 bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <span className="text-[var(--bio-green)]">EVOLVE</span>
                        <span className="text-xs text-muted-foreground">Phase 3</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <div>→ ProposeCircuitMutation</div>
                      <div>→ COMMIT_DNA</div>
                      <div>→ Self-Modification</div>
                      <div className="text-xs text-muted-foreground mt-2">
                        Update DNA structure
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            {isAnimating && (
              <>
                <motion.div
                  className="absolute top-1/3 left-1/4 w-1 h-1 bg-accent rounded-full"
                  animate={{
                    x: ['0%', '100%', '200%'],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
                <motion.div
                  className="absolute top-1/2 left-1/4 w-1 h-1 bg-[var(--neural-violet)] rounded-full"
                  animate={{
                    x: ['0%', '100%', '200%'],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.3
                  }}
                />
                <motion.div
                  className="absolute top-2/3 left-1/4 w-1 h-1 bg-[var(--bio-green)] rounded-full"
                  animate={{
                    x: ['0%', '100%', '200%'],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2.6
                  }}
                />
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Key Mechanisms</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-sm text-accent">Negentropic Self-Assembly</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Maximizes quantum coherence and informational order within experimental domain
              </CardContent>
            </Card>

            <Card className="border-[var(--neural-violet)]/20">
              <CardHeader>
                <CardTitle className="text-sm text-[var(--neural-violet)]">
                  Wasserstein Cost (𝓛ω)
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Metric for quantum state quality and performance degradation detection
              </CardContent>
            </Card>

            <Card className="border-[var(--bio-green)]/20">
              <CardHeader>
                <CardTitle className="text-sm text-[var(--bio-green)]">
                  Recursive Enhancement
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Organism modifies its own DNA to run better experiments in next cycle
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Breakthrough Acceleration Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-l-2 border-accent pl-4">
            <h4 className="font-semibold mb-2">Eliminates Human Latency</h4>
            <p className="text-sm text-muted-foreground">
              Autonomous SENSE-ACT-EVOLVE loop operates 24/7 without manual intervention
            </p>
          </div>
          <div className="border-l-2 border-[var(--neural-violet)] pl-4">
            <h4 className="font-semibold mb-2">Intelligent Exploration</h4>
            <p className="text-sm text-muted-foreground">
              LLM integration processes complex telemetry and proposes non-obvious mutation vectors
            </p>
          </div>
          <div className="border-l-2 border-[var(--bio-green)] pl-4">
            <h4 className="font-semibold mb-2">Structured Knowledge Generation</h4>
            <p className="text-sm text-muted-foreground">
              All insights stored in searchable format for human scientists
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
