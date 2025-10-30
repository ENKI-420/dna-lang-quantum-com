export interface DNABlock {
  domain: string
  security_level?: string
  evolution_rate?: string
  [key: string]: string | string[] | undefined
}

export interface StateBlock {
  [stateName: string]: string[]
}

export interface SenseFunction {
  name: string
  params: string
  body: string
}

export interface ActFunction {
  name: string
  params: string
  body: string
}

export interface EvolvePolicy {
  name: string
  params: string
  body: string
}

export interface Organism {
  id: string
  name: string
  description: string
  category: 'quantum' | 'devops' | 'research' | 'custom'
  dna: DNABlock
  states?: StateBlock
  senses: SenseFunction[]
  acts: ActFunction[]
  evolve: EvolvePolicy[]
  code: string
}

export interface SyntaxDefinition {
  keyword: string
  category: 'structure' | 'sense' | 'act' | 'evolve' | 'operator'
  description: string
  syntax: string
  example: string
}
