import {
  PhiAgent,
  QuantumDNA,
  OrganismState,
  EntanglementBond,
  QuantumResult,
  ManifoldMetrics,
  GENE_LIBRARY,
  createQuantumDNA,
  calculateConsciousnessLevel,
  calculatePhiValue,
  calculateUniversalMemoryMetrics,
  mutateGenes,
  ConsciousnessLevel,
  LAMBDA_PHI,
} from './quantum-types'
import { CID, CIDCodec } from './cid'

export class QuantumOrganismEngine {
  private organisms: Map<string, PhiAgent> = new Map()
  private entanglements: Map<string, EntanglementBond> = new Map()
  private manifold: ManifoldMetrics = {
    curvature: 0,
    entropy: 1.0,
    coherence_density: 0,
    organism_count: 0,
    entanglement_density: 0,
  }

  private wsConnection: WebSocket | null = null
  private telemetryCallbacks: Set<(data: any) => void> = new Set()

  constructor(private quantumBackendUrl?: string) {
    if (quantumBackendUrl) {
      this.connectWebSocket()
    }
  }

  private connectWebSocket() {
    if (!this.quantumBackendUrl) return

    const wsUrl = this.quantumBackendUrl.replace('http', 'ws') + '/ws/telemetry'
    this.wsConnection = new WebSocket(wsUrl)

    this.wsConnection.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        this.telemetryCallbacks.forEach((cb) => cb(data))
      } catch (error) {
        console.error('WebSocket message error:', error)
      }
    }

    this.wsConnection.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    this.wsConnection.onclose = () => {
      setTimeout(() => this.connectWebSocket(), 5000)
    }
  }

  onTelemetry(callback: (data: any) => void) {
    this.telemetryCallbacks.add(callback)
    return () => this.telemetryCallbacks.delete(callback)
  }

  async manifestOrganism(
    organism_id: string,
    genes: string[],
    mutation_rate = 0.01
  ): Promise<PhiAgent> {
    const dna = await createQuantumDNA(organism_id, genes, mutation_rate)
    const metrics = calculateUniversalMemoryMetrics()

    const organism: PhiAgent = {
      id: organism_id,
      dna,
      state: OrganismState.MANIFESTED,
      consciousness_level: ConsciousnessLevel.INERT,
      fitness: 1.0,
      coherence: 0.0,
      lambda_phi_metrics: metrics,
      entangled_with: [],
      children_ids: [],
      generation: 0,
      phi_value: 0,
      created_at: Date.now(),
      last_evolved_at: Date.now(),
    }

    const initialResult = await this.expressAllGenes(organism)
    organism.coherence = initialResult.averageCoherence
    organism.fitness = initialResult.averageFidelity

    const cid = await CID.create(organism, CIDCodec.ORGANISM_DNA)
    organism.cid = cid.toString()

    this.organisms.set(organism_id, organism)
    this.updateManifold()

    return organism
  }

  async expressGene(
    organism_id: string,
    gene_name: string
  ): Promise<QuantumResult> {
    const organism = this.organisms.get(organism_id)
    if (!organism) throw new Error(`Organism ${organism_id} not found`)

    const geneConfig = GENE_LIBRARY[gene_name]
    if (!geneConfig)
      throw new Error(`Gene ${gene_name} not in library`)

    const result = await this.executeQuantumCircuit(
      geneConfig.circuit,
      organism_id
    )

    organism.coherence = (organism.coherence + result.coherence) / 2
    organism.fitness = (organism.fitness + result.fidelity) / 2

    return result
  }

  private async executeQuantumCircuit(
    circuit: string,
    organism_id: string
  ): Promise<QuantumResult> {
    if (this.quantumBackendUrl) {
      try {
        const response = await fetch(
          `${this.quantumBackendUrl}/api/consciousness/phase-conjugate`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              organism_id,
              circuit,
              lambda_phi_modulation: true,
            }),
          }
        )

        if (!response.ok) throw new Error('Quantum backend error')

        const data = await response.json()
        const cid = await CID.create(data, CIDCodec.QUANTUM_STATE)

        return {
          circuit,
          backend: 'lambda-phi-runtime',
          fidelity: data.result?.fidelity || 0.95,
          coherence: data.result?.coherence || 0.85,
          execution_time_ms: data.result?.execution_time_ms || 0,
          job_id: data.job_id,
          cid: cid.toString(),
        }
      } catch (error) {
        console.warn('Quantum backend unavailable, using simulation:', error)
      }
    }

    return this.simulateQuantumCircuit(circuit)
  }

  private simulateQuantumCircuit(circuit: string): QuantumResult {
    const fidelity = 0.9 + Math.random() * 0.1
    const coherence = 0.8 + Math.random() * 0.15
    const execution_time_ms = 10 + Math.random() * 40

    return {
      circuit,
      backend: 'simulation',
      fidelity,
      coherence,
      execution_time_ms,
    }
  }

  async expressAllGenes(
    organism: PhiAgent
  ): Promise<{ averageFidelity: number; averageCoherence: number }> {
    const results = await Promise.all(
      organism.dna.genes.map((gene) => this.expressGene(organism.id, gene))
    )

    const averageFidelity =
      results.reduce((sum, r) => sum + r.fidelity, 0) / results.length
    const averageCoherence =
      results.reduce((sum, r) => sum + r.coherence, 0) / results.length

    return { averageFidelity, averageCoherence }
  }

  async evolveOrganism(
    organism_id: string,
    generations = 10
  ): Promise<PhiAgent> {
    const organism = this.organisms.get(organism_id)
    if (!organism) throw new Error(`Organism ${organism_id} not found`)

    organism.state = OrganismState.EVOLVING

    for (let gen = 0; gen < generations; gen++) {
      const availableGenes = Object.keys(GENE_LIBRARY)
      const mutatedDNA = await mutateGenes(organism.dna, availableGenes)

      const tempOrganism = { ...organism, dna: mutatedDNA }
      const results = await this.expressAllGenes(tempOrganism)

      const newFitness = results.averageFidelity
      const newCoherence = results.averageCoherence

      if (newFitness >= organism.fitness) {
        organism.dna = mutatedDNA
        organism.fitness = newFitness
        organism.coherence = newCoherence
        organism.generation++
        organism.last_evolved_at = Date.now()
      }
    }

    organism.consciousness_level = calculateConsciousnessLevel(
      organism.fitness,
      organism.coherence,
      organism.lambda_phi_metrics.decoherence_resistance
    )

    organism.phi_value = calculatePhiValue(
      organism,
      organism.entangled_with.length
    )

    if (organism.consciousness_level >= ConsciousnessLevel.CONSCIOUS) {
      organism.state = OrganismState.CONSCIOUS
    }

    const cid = await CID.create(organism, CIDCodec.ORGANISM_DNA)
    organism.cid = cid.toString()

    this.organisms.set(organism_id, organism)
    this.updateManifold()

    return organism
  }

  async entangleOrganisms(
    agent_a_id: string,
    agent_b_id: string
  ): Promise<EntanglementBond> {
    const agent_a = this.organisms.get(agent_a_id)
    const agent_b = this.organisms.get(agent_b_id)

    if (!agent_a || !agent_b) throw new Error('Organisms not found')

    const bellCircuit = 'H(q0); CNOT(q0, q1)'
    const result = await this.executeQuantumCircuit(bellCircuit, agent_a_id)

    const bond: EntanglementBond = {
      agent_a: agent_a_id,
      agent_b: agent_b_id,
      strength: Math.random() * 0.5 + 0.5,
      fidelity: result.fidelity,
      decoherence_resistance:
        agent_a.lambda_phi_metrics.decoherence_resistance,
      created_at: Date.now(),
    }

    const cid = await CID.create(bond, CIDCodec.ENTANGLEMENT_BOND)
    bond.cid = cid.toString()

    const bondKey = `${agent_a_id}:${agent_b_id}`
    this.entanglements.set(bondKey, bond)

    agent_a.entangled_with.push(agent_b_id)
    agent_b.entangled_with.push(agent_a_id)
    agent_a.state = OrganismState.ENTANGLED
    agent_b.state = OrganismState.ENTANGLED

    this.updateManifold()

    return bond
  }

  async teleportInformation(
    from_id: string,
    to_id: string,
    info: any
  ): Promise<{ success: boolean; fidelity: number }> {
    const bondKey = `${from_id}:${to_id}`
    const reverseBondKey = `${to_id}:${from_id}`

    const bond =
      this.entanglements.get(bondKey) || this.entanglements.get(reverseBondKey)

    if (!bond) {
      throw new Error('No entanglement bond exists between organisms')
    }

    const successProbability = bond.fidelity * bond.decoherence_resistance
    const success = Math.random() < successProbability

    return {
      success,
      fidelity: bond.fidelity,
    }
  }

  async applyRicciFlow(
    dt = 0.01,
    iterations = 10
  ): Promise<ManifoldMetrics> {
    for (let i = 0; i < iterations; i++) {
      const dCurvature = -2 * this.manifold.curvature * dt
      this.manifold.curvature += dCurvature

      const targetEntropy = 0.1
      const dEntropy = (targetEntropy - this.manifold.entropy) * dt * 5
      this.manifold.entropy += dEntropy

      this.manifold.coherence_density = 0
      this.organisms.forEach((org) => {
        this.manifold.coherence_density += org.coherence
      })
      if (this.organisms.size > 0) {
        this.manifold.coherence_density /= this.organisms.size
      }
    }

    return this.manifold
  }

  private updateManifold() {
    this.manifold.organism_count = this.organisms.size
    this.manifold.entanglement_density = this.entanglements.size

    let totalCoherence = 0
    this.organisms.forEach((org) => {
      totalCoherence += org.coherence
    })
    this.manifold.coherence_density =
      this.organisms.size > 0 ? totalCoherence / this.organisms.size : 0
  }

  getOrganism(id: string): PhiAgent | undefined {
    return this.organisms.get(id)
  }

  getAllOrganisms(): PhiAgent[] {
    return Array.from(this.organisms.values())
  }

  getManifold(): ManifoldMetrics {
    return { ...this.manifold }
  }

  getEntanglements(): EntanglementBond[] {
    return Array.from(this.entanglements.values())
  }

  async getOrganismByCID(cid: string): Promise<PhiAgent | undefined> {
    for (const organism of this.organisms.values()) {
      if (organism.cid === cid) return organism
    }
    return undefined
  }

  disconnect() {
    if (this.wsConnection) {
      this.wsConnection.close()
      this.wsConnection = null
    }
  }
}
