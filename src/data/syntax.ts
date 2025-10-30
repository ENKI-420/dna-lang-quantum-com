import { SyntaxDefinition } from '@/types/dnalang'

export const syntaxDefinitions: SyntaxDefinition[] = [
  {
    keyword: 'ORGANISM',
    category: 'structure',
    description: 'Defines a self-evolving autonomous agent organism with DNA, STATES, SENSES, ACTS, and EVOLVE blocks',
    syntax: 'ORGANISM <Name> { ... }',
    example: 'ORGANISM QuantumSwarm { DNA { domain: "quantum_computing" } }'
  },
  {
    keyword: 'DNA',
    category: 'structure',
    description: 'Configuration block containing domain, evolution rate, security level, and organism-specific parameters',
    syntax: 'DNA { <key>: <value>, ... }',
    example: 'DNA { domain: "quantum_computing", evolution_rate: "adaptive_high" }'
  },
  {
    keyword: 'STATES',
    category: 'structure',
    description: 'Defines the possible operational states the organism can occupy',
    syntax: 'STATES { <StateName>: { "Value1", "Value2", ... } }',
    example: 'STATES { QuantumState: { "Coherent", "Decoherent", "Optimizing" } }'
  },
  {
    keyword: 'SENSE',
    category: 'sense',
    description: 'Input function that monitors environment, receives data, and triggers actions based on conditions',
    syntax: 'SENSE <Name>(<params>) { <logic> }',
    example: 'SENSE CoherenceMonitor(QubitArray: Array) { MONITOR QubitArray, INTERVAL: 1s }'
  },
  {
    keyword: 'ACT',
    category: 'act',
    description: 'Executable operation that performs actions on external systems, databases, or quantum backends',
    syntax: 'ACT <Name>(<params>) { <logic> }',
    example: 'ACT RunCircuit(CircuitDef: JSON) { EXECUTE circuit ON quantum_hardware }'
  },
  {
    keyword: 'EVOLVE',
    category: 'evolve',
    description: 'Self-modification policy that updates organism DNA, adapts behavior, and implements mutations',
    syntax: 'EVOLVE <Name>(<params>) { <logic> }',
    example: 'EVOLVE ProposeCircuitMutation(Data: Array) { APPLY mutation TO DNA.circuit_template }'
  },
  {
    keyword: 'MONITOR',
    category: 'sense',
    description: 'Continuously observes a data source at specified intervals',
    syntax: 'MONITOR <source>, INTERVAL: <time>',
    example: 'MONITOR QubitArray, INTERVAL: 100ms'
  },
  {
    keyword: 'IF',
    category: 'operator',
    description: 'Conditional branching operator for decision logic',
    syntax: 'IF <condition> THEN <action>',
    example: 'IF coherence_metric > threshold THEN ACT TriggerDiagnosis'
  },
  {
    keyword: 'OUTPUT',
    category: 'operator',
    description: 'Routes data from one function to another (SENSE → ACT or ACT → EVOLVE)',
    syntax: 'OUTPUT <data> -> <target>',
    example: 'OUTPUT coherence_metric -> ACT TriggerDiagnosis'
  },
  {
    keyword: 'SET STATE',
    category: 'operator',
    description: 'Changes the organism\'s operational state',
    syntax: 'SET STATE <StateName> = "<Value>"',
    example: 'SET STATE QuantumState = "Decoherent"'
  },
  {
    keyword: 'COMMIT_DNA',
    category: 'evolve',
    description: 'Persists modifications to the organism\'s DNA configuration (self-modification)',
    syntax: 'COMMIT_DNA',
    example: 'SET DNA.evolution_rate = "aggressive"\nCOMMIT_DNA'
  },
  {
    keyword: 'LLM_QUERY',
    category: 'act',
    description: 'Executes an LLM inference call using spark.llm with optional JSON mode',
    syntax: 'LLM_QUERY <model> WITH PROMPT: "<prompt>"',
    example: 'LLM_QUERY spark.llm WITH PROMPT: "Analyze quantum circuit performance"'
  },
  {
    keyword: 'EXECUTE',
    category: 'act',
    description: 'Runs a command or operation on external systems',
    syntax: 'EXECUTE <command> ON <target>',
    example: 'EXECUTE circuit ON quantum_hardware'
  },
  {
    keyword: 'CALCULATE',
    category: 'operator',
    description: 'Performs a computation and stores the result',
    syntax: 'CALCULATE <variable> AS <expression>',
    example: 'CALCULATE coherence_metric AS quantum_wasserstein_cost'
  },
  {
    keyword: 'MEASURE',
    category: 'sense',
    description: 'Queries quantum hardware or sensors for measurement data',
    syntax: 'MEASURE <property> FOR <target>',
    example: 'MEASURE T1_time, T2_time FOR ALL qubits'
  },
  {
    keyword: 'APPLY',
    category: 'evolve',
    description: 'Implements a mutation or modification to DNA structure',
    syntax: 'APPLY <mutation> TO <target>',
    example: 'APPLY mutation_proposal TO DNA.circuit_template'
  },
  {
    keyword: 'FOR EACH',
    category: 'operator',
    description: 'Iterates over a collection',
    syntax: 'FOR EACH <item> IN <collection>',
    example: 'FOR EACH pair IN QubitPairs\n  MEASURE entanglement_fidelity'
  },
  {
    keyword: 'STORE',
    category: 'operator',
    description: 'Persists data to key-value storage',
    syntax: 'STORE <data> IN <location>',
    example: 'STORE results IN experiment_history'
  },
  {
    keyword: 'LOG_INFO',
    category: 'operator',
    description: 'Records informational message to organism logs',
    syntax: 'LOG_INFO "<message>"',
    example: 'LOG_INFO "Circuit DNA mutated - Generation {count}"'
  },
  {
    keyword: 'LOG_WARNING',
    category: 'operator',
    description: 'Records warning message to organism logs',
    syntax: 'LOG_WARNING "<message>"',
    example: 'LOG_WARNING "Evolution rate reduced due to low success rate"'
  },
  {
    keyword: 'LOG_ALERT',
    category: 'operator',
    description: 'Records critical alert message requiring attention',
    syntax: 'LOG_ALERT "<message>"',
    example: 'LOG_ALERT "Quota near limit"'
  }
]

export const getSyntaxByCategory = (category: string): SyntaxDefinition[] => {
  return syntaxDefinitions.filter(def => def.category === category)
}

export const searchSyntax = (query: string): SyntaxDefinition[] => {
  const lowerQuery = query.toLowerCase()
  return syntaxDefinitions.filter(
    def =>
      def.keyword.toLowerCase().includes(lowerQuery) ||
      def.description.toLowerCase().includes(lowerQuery)
  )
}
