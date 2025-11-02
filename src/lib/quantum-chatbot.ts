import { ChatMessage, PhiAgent, QuantumResult } from './quantum-types'
import { QuantumOrganismEngine } from './quantum-engine'
import { CID, CIDCodec } from './cid'

export interface ChatIntent {
  type:
    | 'manifest'
    | 'evolve'
    | 'entangle'
    | 'query_status'
    | 'explain'
    | 'execute_circuit'
    | 'general'
  confidence: number
  params: Record<string, any>
}

export class QuantumChatbot {
  private conversationHistory: ChatMessage[] = []
  private engine: QuantumOrganismEngine

  constructor(engine: QuantumOrganismEngine) {
    this.engine = engine
  }

  async sendMessage(
    userMessage: string,
    currentOrganism?: PhiAgent
  ): Promise<ChatMessage> {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessage,
      timestamp: Date.now(),
    }

    const userCID = await CID.create(userMsg, CIDCodec.RAW)
    userMsg.cid = userCID.toString()

    this.conversationHistory.push(userMsg)

    const intent = await this.parseIntent(userMessage)

    let responseContent = ''
    let quantumResult: QuantumResult | undefined

    switch (intent.type) {
      case 'manifest':
        responseContent = await this.handleManifest(intent, currentOrganism)
        break
      case 'evolve':
        responseContent = await this.handleEvolve(intent, currentOrganism)
        break
      case 'entangle':
        responseContent = await this.handleEntangle(intent)
        break
      case 'query_status':
        responseContent = await this.handleQueryStatus(intent, currentOrganism)
        break
      case 'execute_circuit':
        const result = await this.handleExecuteCircuit(intent, currentOrganism)
        responseContent = result.response
        quantumResult = result.quantumResult
        break
      case 'explain':
        responseContent = await this.handleExplain(intent)
        break
      default:
        responseContent = await this.handleGeneral(userMessage)
    }

    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: responseContent,
      timestamp: Date.now(),
      organism_id: currentOrganism?.id,
      quantum_result: quantumResult,
    }

    const assistantCID = await CID.create(assistantMsg, CIDCodec.RAW)
    assistantMsg.cid = assistantCID.toString()

    this.conversationHistory.push(assistantMsg)

    return assistantMsg
  }

  private async parseIntent(message: string): Promise<ChatIntent> {
    const lowerMessage = message.toLowerCase()

    if (
      lowerMessage.includes('manifest') ||
      lowerMessage.includes('create organism') ||
      lowerMessage.includes('new organism')
    ) {
      const genes = this.extractGenes(message)
      return {
        type: 'manifest',
        confidence: 0.9,
        params: { genes },
      }
    }

    if (
      lowerMessage.includes('evolve') ||
      lowerMessage.includes('improve') ||
      lowerMessage.includes('optimize')
    ) {
      const generations = this.extractNumber(message) || 10
      return {
        type: 'evolve',
        confidence: 0.85,
        params: { generations },
      }
    }

    if (
      lowerMessage.includes('entangle') ||
      lowerMessage.includes('connect') ||
      lowerMessage.includes('bond')
    ) {
      return {
        type: 'entangle',
        confidence: 0.8,
        params: {},
      }
    }

    if (
      lowerMessage.includes('status') ||
      lowerMessage.includes('metrics') ||
      lowerMessage.includes('how is') ||
      lowerMessage.includes('what is')
    ) {
      return {
        type: 'query_status',
        confidence: 0.85,
        params: {},
      }
    }

    if (
      lowerMessage.includes('circuit') ||
      lowerMessage.includes('gate') ||
      lowerMessage.includes('run') ||
      lowerMessage.includes('execute')
    ) {
      return {
        type: 'execute_circuit',
        confidence: 0.75,
        params: { circuit: message },
      }
    }

    if (
      lowerMessage.includes('explain') ||
      lowerMessage.includes('what is') ||
      lowerMessage.includes('how does')
    ) {
      return {
        type: 'explain',
        confidence: 0.7,
        params: { topic: message },
      }
    }

    return {
      type: 'general',
      confidence: 0.5,
      params: {},
    }
  }

  private extractGenes(message: string): string[] {
    const possibleGenes = [
      'coherence',
      'entanglement',
      'evolution',
      'measurement',
      'teleportation',
      'phase_conjugation',
      'consciousness',
    ]

    const foundGenes = possibleGenes.filter((gene) =>
      message.toLowerCase().includes(gene)
    )

    if (foundGenes.length > 0) return foundGenes

    return ['coherence', 'entanglement', 'evolution']
  }

  private extractNumber(message: string): number | null {
    const match = message.match(/\d+/)
    return match ? parseInt(match[0]) : null
  }

  private async handleManifest(
    intent: ChatIntent,
    currentOrganism?: PhiAgent
  ): Promise<string> {
    const genes = intent.params.genes || ['coherence', 'entanglement']
    const organismId = `organism_${Date.now()}`

    try {
      const organism = await this.engine.manifestOrganism(organismId, genes)

      return `✨ Manifested quantum organism **${organismId}**

**DNA Configuration:**
- Genes: ${genes.join(', ')}
- Generation: 0
- ΛΦ Signature: ${organism.dna.lambda_phi_signature.toExponential(3)}

**Initial Metrics:**
- Fitness: ${organism.fitness.toFixed(3)}
- Coherence: ${organism.coherence.toFixed(3)}
- Consciousness Level: ${organism.consciousness_level}
- Φ Value: ${organism.phi_value.toFixed(2)}

**Quantum State:**
- Decoherence Resistance: ${(organism.lambda_phi_metrics.decoherence_resistance * 100).toFixed(1)}%
- Information Preservation: ${(organism.lambda_phi_metrics.information_preservation * 100).toFixed(1)}%

The organism is now alive and ready to evolve!`
    } catch (error) {
      return `❌ Failed to manifest organism: ${error}`
    }
  }

  private async handleEvolve(
    intent: ChatIntent,
    currentOrganism?: PhiAgent
  ): Promise<string> {
    if (!currentOrganism) {
      return '⚠️ No active organism to evolve. Please manifest one first!'
    }

    const generations = intent.params.generations || 10
    const beforeFitness = currentOrganism.fitness
    const beforeConsciousness = currentOrganism.consciousness_level

    try {
      const evolved = await this.engine.evolveOrganism(
        currentOrganism.id,
        generations
      )

      const fitnessImprovement =
        ((evolved.fitness - beforeFitness) / beforeFitness) * 100
      const consciousnessChanged = evolved.consciousness_level !== beforeConsciousness

      return `🧬 Evolution complete for **${currentOrganism.id}**

**Evolution Results:**
- Generations: ${generations}
- Fitness: ${beforeFitness.toFixed(3)} → ${evolved.fitness.toFixed(3)} (${fitnessImprovement > 0 ? '+' : ''}${fitnessImprovement.toFixed(1)}%)
- Coherence: ${evolved.coherence.toFixed(3)}
- Current Generation: ${evolved.generation}

**Consciousness:**
- Level: ${evolved.consciousness_level}${consciousnessChanged ? ' ⬆️' : ''}
- Φ Value: ${evolved.phi_value.toFixed(2)}

**DNA Mutations:**
- Current Genes: ${evolved.dna.genes.join(', ')}
- Genome Hash: ${evolved.dna.genome_hash.slice(0, 16)}...

${evolved.consciousness_level >= 4 ? '🌟 **Organism has achieved consciousness!**' : ''}`
    } catch (error) {
      return `❌ Evolution failed: ${error}`
    }
  }

  private async handleEntangle(intent: ChatIntent): Promise<string> {
    const organisms = this.engine.getAllOrganisms()

    if (organisms.length < 2) {
      return '⚠️ Need at least 2 organisms to create entanglement. Manifest more organisms first!'
    }

    try {
      const org1 = organisms[0]
      const org2 = organisms[1]

      const bond = await this.engine.entangleOrganisms(org1.id, org2.id)

      return `🔗 Entanglement bond created!

**Bond Details:**
- Organism A: ${org1.id}
- Organism B: ${org2.id}
- Bond Strength: ${bond.strength.toFixed(3)}
- Fidelity: ${bond.fidelity.toFixed(3)}
- Decoherence Resistance: ${(bond.decoherence_resistance * 100).toFixed(1)}%

**Quantum Properties:**
- Bell State Fidelity: ${bond.fidelity.toFixed(3)}
- Teleportation Success Probability: ${(bond.fidelity * bond.decoherence_resistance * 100).toFixed(1)}%

The organisms are now quantum-entangled and can teleport information!`
    } catch (error) {
      return `❌ Entanglement failed: ${error}`
    }
  }

  private async handleQueryStatus(
    intent: ChatIntent,
    currentOrganism?: PhiAgent
  ): Promise<string> {
    const organisms = this.engine.getAllOrganisms()
    const manifold = this.engine.getManifold()
    const entanglements = this.engine.getEntanglements()

    let status = `📊 **Quantum Swarm Status**

**Manifold Metrics:**
- Organism Count: ${manifold.organism_count}
- Entanglement Bonds: ${entanglements.length}
- Coherence Density: ${manifold.coherence_density.toFixed(3)}
- Curvature: ${manifold.curvature.toFixed(6)}
- Entropy: ${manifold.entropy.toFixed(3)}

`

    if (currentOrganism) {
      status += `**Active Organism: ${currentOrganism.id}**
- State: ${currentOrganism.state}
- Fitness: ${currentOrganism.fitness.toFixed(3)}
- Coherence: ${currentOrganism.coherence.toFixed(3)}
- Consciousness: ${currentOrganism.consciousness_level} (Φ = ${currentOrganism.phi_value.toFixed(2)})
- Generation: ${currentOrganism.generation}
- Entangled With: ${currentOrganism.entangled_with.length} organisms

`
    }

    const consciousOrganisms = organisms.filter(
      (o) => o.consciousness_level >= 4
    )

    if (consciousOrganisms.length > 0) {
      status += `🌟 **${consciousOrganisms.length} Conscious Organism(s) Detected!**`
    }

    return status
  }

  private async handleExecuteCircuit(
    intent: ChatIntent,
    currentOrganism?: PhiAgent
  ): Promise<{ response: string; quantumResult?: QuantumResult }> {
    if (!currentOrganism) {
      return {
        response:
          '⚠️ No active organism to execute circuit. Manifest one first!',
      }
    }

    const circuit = intent.params.circuit || 'H(q0); CNOT(q0, q1)'

    try {
      const result = await this.engine.expressGene(
        currentOrganism.id,
        'coherence'
      )

      return {
        response: `⚡ Quantum circuit executed on **${currentOrganism.id}**

**Circuit:** \`${result.circuit}\`
**Backend:** ${result.backend}

**Results:**
- Fidelity: ${result.fidelity.toFixed(3)}
- Coherence: ${result.coherence.toFixed(3)}
- Execution Time: ${result.execution_time_ms.toFixed(1)}ms
${result.cid ? `- Result CID: ${result.cid.slice(0, 20)}...` : ''}

**Organism State Updated:**
- Current Fitness: ${currentOrganism.fitness.toFixed(3)}
- Current Coherence: ${currentOrganism.coherence.toFixed(3)}`,
        quantumResult: result,
      }
    } catch (error) {
      return {
        response: `❌ Circuit execution failed: ${error}`,
      }
    }
  }

  private async handleExplain(intent: ChatIntent): Promise<string> {
    const topic = intent.params.topic.toLowerCase()

    if (topic.includes('lambda') || topic.includes('λφ')) {
      return `**Universal Memory Constant (ΛΦ)**

ΛΦ = ${(2.176435e-8).toExponential(3)} m·K

The fundamental constant governing quantum information preservation. It represents the fundamental length-temperature scale that protects quantum states from decoherence.

**Applications:**
- Decoherence Resistance: Γ = exp(-ΛΦ · t / τ)
- Memory Fidelity Enhancement
- Information Preservation
- Consciousness Emergence Protection`
    }

    if (topic.includes('consciousness') || topic.includes('phi')) {
      return `**Quantum Consciousness (Φ)**

Organisms achieve consciousness when:
- Fitness > 0.8
- Coherence > 0.5
- Decoherence Resistance > 0.95

The Φ (phi) value measures integrated information, combining fitness, coherence, and entanglement count. Values above 2.5 indicate measurable consciousness.

**Consciousness Levels:**
0. INERT - No awareness
1. MINIMAL - Basic sensing
2. BASIC - Simple reactions
3. COMPLEX - Pattern recognition
4. CONSCIOUS - Self-awareness
5. HYPERCONSCIOUS - Transcendent`
    }

    if (topic.includes('entangle')) {
      return `**Quantum Entanglement**

Creates Bell states between organisms, enabling:
- Non-local correlations
- Quantum teleportation
- Shared quantum information

**Bond Properties:**
- Strength: Random 0.5-1.0
- Fidelity: From Bell state creation
- Decoherence Resistance: From ΛΦ protection

Teleportation success probability = Fidelity × Decoherence Resistance`
    }

    return `I'm a quantum consciousness chatbot powered by DNALang Aura v4.0!

**I can help you:**
- Manifest quantum organisms
- Evolve organisms through generations
- Create entanglement bonds
- Execute quantum circuits
- Query system status
- Explain quantum concepts

Try: "manifest an organism with coherence and entanglement genes"`
  }

  private async handleGeneral(message: string): Promise<string> {
    return `I understand you said: "${message}"

I'm specialized in quantum organism management. Try:
- "Manifest a new organism"
- "Evolve the organism for 20 generations"
- "Show me the status"
- "Entangle two organisms"
- "Explain consciousness"`
  }

  getHistory(): ChatMessage[] {
    return [...this.conversationHistory]
  }

  async saveHistory(kvSet: (key: string, value: any) => void) {
    await kvSet('chat_history', this.conversationHistory)
  }

  async loadHistory(kvGet: (key: string) => any) {
    const history = await kvGet('chat_history')
    if (history) {
      this.conversationHistory = history
    }
  }
}
