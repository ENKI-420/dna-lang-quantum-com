import { Organism } from '@/types/dnalang'
import { quantumSwarmOrganism } from './organisms/quantum-swarm'
import { devFlowCopilotAgent } from './organisms/devflow-copilot'

export const organisms: Organism[] = [
  quantumSwarmOrganism,
  devFlowCopilotAgent
]

export const getOrganismById = (id: string): Organism | undefined => {
  return organisms.find(org => org.id === id)
}
