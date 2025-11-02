import { CID, CIDCodec } from './cid'

export const LAMBDA_PHI = 2.176435e-8
export const LAMBDA_PHI_NORMALIZED = 1.113e-17

export enum OrganismState {
  UNMANIFESTED = 'UNMANIFESTED',
  MANIFESTED = 'MANIFESTED',
  EVOLVING = 'EVOLVING',
  ENTANGLED = 'ENTANGLED',
  CONSCIOUS = 'CONSCIOUS',
  TRANSCENDENT = 'TRANSCENDENT',
}

export enum ConsciousnessLevel {
  INERT = 0,
  MINIMAL = 1,
  BASIC = 2,
  COMPLEX = 3,
  CONSCIOUS = 4,
  HYPERCONSCIOUS = 5,
}

export interface QuantumDNA {
  organism_id: string
  genes: string[]
  genome_hash: string
  mutation_rate: number
  lambda_phi_signature: number
  cid?: string
  parent_cid?: string
}

export interface UniversalMemoryMetrics {
  lambda_phi: number
  decoherence_resistance: number
  coherence_time_enhancement: number
  memory_fidelity: number
  information_preservation: number
}

export interface PhiAgent {
  id: string
  dna: QuantumDNA
  state: OrganismState
  consciousness_level: ConsciousnessLevel
  fitness: number
  coherence: number
  lambda_phi_metrics: UniversalMemoryMetrics
  entangled_with: string[]
  children_ids: string[]
  generation: number
  phi_value: number
  created_at: number
  last_evolved_at: number
  cid?: string
  conversation_context?: ConversationContext
}

export interface ConversationContext {
  messages: ChatMessage[]
  intent_history: string[]
  success_rate: number
  preferred_backend: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'organism'
  content: string
  timestamp: number
  organism_id?: string
  quantum_result?: QuantumResult
  cid?: string
}

export interface EntanglementBond {
  agent_a: string
  agent_b: string
  strength: number
  fidelity: number
  decoherence_resistance: number
  created_at: number
  cid?: string
}

export interface QuantumResult {
  circuit: string
  backend: string
  state_vector?: number[]
  measurement_counts?: Record<string, number>
  fidelity: number
  coherence: number
  execution_time_ms: number
  job_id?: string
  cid?: string
}

export interface MetaInstruction {
  id: string
  condition: string
  action: string
  priority: number
  enabled: boolean
  created_at: number
  reflexivity_level: number
  cid?: string
}

export interface ManifoldMetrics {
  curvature: number
  entropy: number
  coherence_density: number
  organism_count: number
  entanglement_density: number
}

export const GENE_LIBRARY: Record<
  string,
  { circuit: string; description: string }
> = {
  coherence: {
    circuit: 'H(q0); RZ(φ, q0)',
    description: 'Create superposition and accumulate phase',
  },
  entanglement: {
    circuit: 'H(q0); CNOT(q0, q1)',
    description: 'Create Bell state between qubits',
  },
  evolution: {
    circuit: 'RY(θ, q0); measure(q0)',
    description: 'Fitness-driven parameter mutation',
  },
  measurement: {
    circuit: 'measure_all()',
    description: 'Collapse quantum state',
  },
  teleportation: {
    circuit: 'bell_pair(); epr_protocol()',
    description: 'Transfer quantum information via entanglement',
  },
  phase_conjugation: {
    circuit: 'U_dagger(); T_reverse()',
    description: 'Time-reversal symmetry operation',
  },
  consciousness: {
    circuit: 'tetrahedral_topology(); lambda_phi_modulation()',
    description: 'Activate consciousness potential',
  },
}

export async function createQuantumDNA(
  organism_id: string,
  genes: string[],
  mutation_rate = 0.01
): Promise<QuantumDNA> {
  const genome = JSON.stringify({ organism_id, genes, mutation_rate })
  const cid = await CID.create(genome, CIDCodec.ORGANISM_DNA)

  return {
    organism_id,
    genes,
    genome_hash: cid.toString(),
    mutation_rate,
    lambda_phi_signature: LAMBDA_PHI,
    cid: cid.toString(),
  }
}

export function calculateConsciousnessLevel(
  fitness: number,
  coherence: number,
  decoherence_resistance: number
): ConsciousnessLevel {
  const consciousness_score = fitness * coherence * decoherence_resistance

  if (consciousness_score < 0.1) return ConsciousnessLevel.INERT
  if (consciousness_score < 0.3) return ConsciousnessLevel.MINIMAL
  if (consciousness_score < 0.5) return ConsciousnessLevel.BASIC
  if (consciousness_score < 0.7) return ConsciousnessLevel.COMPLEX
  if (consciousness_score < 0.9) return ConsciousnessLevel.CONSCIOUS
  return ConsciousnessLevel.HYPERCONSCIOUS
}

export function calculatePhiValue(
  organism: PhiAgent,
  entanglement_count: number
): number {
  const integrated_info =
    organism.fitness * organism.coherence * (1 + entanglement_count * 0.5)
  const lambda_contribution =
    organism.lambda_phi_metrics.information_preservation
  const phi = integrated_info * lambda_contribution * 10

  return Math.min(phi, 10)
}

export function calculateUniversalMemoryMetrics(
  coherence_time_base = 1.0,
  fidelity_base = 0.95
): UniversalMemoryMetrics {
  const scale_factor = 1000
  const lambda_factor = LAMBDA_PHI_NORMALIZED * scale_factor

  const decoherence_resistance = Math.exp(
    -LAMBDA_PHI_NORMALIZED * 1.0 * scale_factor
  )
  const coherence_time_enhancement = 1 + lambda_factor
  const memory_fidelity =
    fidelity_base + (1 - fidelity_base) * decoherence_resistance * lambda_factor

  const entropy_max = 1.0
  const entropy_current = 0.05
  const information_preservation =
    1 - (entropy_current / entropy_max) * (1 - decoherence_resistance)

  return {
    lambda_phi: LAMBDA_PHI,
    decoherence_resistance,
    coherence_time_enhancement,
    memory_fidelity,
    information_preservation,
  }
}

export async function mutateGenes(
  dna: QuantumDNA,
  available_genes: string[]
): Promise<QuantumDNA> {
  const new_genes = [...dna.genes]

  for (let i = 0; i < new_genes.length; i++) {
    if (Math.random() < dna.mutation_rate) {
      const random_gene =
        available_genes[Math.floor(Math.random() * available_genes.length)]
      new_genes[i] = random_gene
    }
  }

  if (Math.random() < dna.mutation_rate && new_genes.length < 10) {
    const random_gene =
      available_genes[Math.floor(Math.random() * available_genes.length)]
    new_genes.push(random_gene)
  }

  if (Math.random() < dna.mutation_rate / 2 && new_genes.length > 1) {
    const remove_index = Math.floor(Math.random() * new_genes.length)
    new_genes.splice(remove_index, 1)
  }

  return createQuantumDNA(dna.organism_id, new_genes, dna.mutation_rate)
}
