import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DNASyntaxHighlighter } from './DNASyntaxHighlighter'
import { Plus, Trash, Play, Download, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface SenseBlock {
  id: string
  name: string
  source: string
  frequency: string
}

interface ActBlock {
  id: string
  name: string
  operation: string
  target: string
}

interface EvolvePolicy {
  id: string
  trigger: string
  mutation: string
}

export function OrganismDesigner() {
  const [organismName, setOrganismName] = useState('MyOrganism')
  const [domain, setDomain] = useState('quantum_research')
  const [evolutionRate, setEvolutionRate] = useState('0.15')
  const [securityLevel, setSecurityLevel] = useState('high')
  const [senses, setSenses] = useState<SenseBlock[]>([])
  const [acts, setActs] = useState<ActBlock[]>([])
  const [evolves, setEvolves] = useState<EvolvePolicy[]>([])
  const [customDNA, setCustomDNA] = useState('')

  const addSense = () => {
    setSenses([
      ...senses,
      {
        id: crypto.randomUUID(),
        name: `sense_${senses.length + 1}`,
        source: 'spark.kv',
        frequency: '30s'
      }
    ])
  }

  const addAct = () => {
    setActs([
      ...acts,
      {
        id: crypto.randomUUID(),
        name: `act_${acts.length + 1}`,
        operation: 'EXECUTE_CIRCUIT',
        target: 'quantum_backend'
      }
    ])
  }

  const addEvolve = () => {
    setEvolves([
      ...evolves,
      {
        id: crypto.randomUUID(),
        trigger: 'fitness < 0.8',
        mutation: 'MUTATE_PARAMETERS'
      }
    ])
  }

  const removeSense = (id: string) => {
    setSenses(senses.filter(s => s.id !== id))
  }

  const removeAct = (id: string) => {
    setActs(acts.filter(a => a.id !== id))
  }

  const removeEvolve = (id: string) => {
    setEvolves(evolves.filter(e => e.id !== id))
  }

  const generateCode = () => {
    let code = `ORGANISM ${organismName} {\n`
    code += `  DNA {\n`
    code += `    domain: "${domain}"\n`
    code += `    evolution_rate: ${evolutionRate}\n`
    code += `    security_level: "${securityLevel}"\n`
    code += `    version: "1.0.0"\n`
    if (customDNA.trim()) {
      code += `    ${customDNA.trim()}\n`
    }
    code += `  }\n\n`

    code += `  STATES {\n`
    code += `    current_state: "IDLE"\n`
    code += `    transitions: ["IDLE" -> "SENSING" -> "ACTING" -> "EVOLVING" -> "IDLE"]\n`
    code += `  }\n\n`

    if (senses.length > 0) {
      code += `  SENSES {\n`
      senses.forEach(sense => {
        code += `    ${sense.name}: {\n`
        code += `      source: ${sense.source}\n`
        code += `      frequency: ${sense.frequency}\n`
        code += `      transform: AUTO\n`
        code += `    }\n`
      })
      code += `  }\n\n`
    }

    if (acts.length > 0) {
      code += `  ACTS {\n`
      acts.forEach(act => {
        code += `    ${act.name}: {\n`
        code += `      operation: ${act.operation}\n`
        code += `      target: ${act.target}\n`
        code += `      retry_policy: EXPONENTIAL_BACKOFF\n`
        code += `    }\n`
      })
      code += `  }\n\n`
    }

    if (evolves.length > 0) {
      code += `  EVOLVE {\n`
      evolves.forEach(evolve => {
        code += `    WHEN ${evolve.trigger} {\n`
        code += `      ${evolve.mutation}\n`
        code += `    }\n`
      })
      code += `  }\n\n`
    }

    code += `  FITNESS {\n`
    code += `    CALCULATE: (coherence_time * 0.4) + (success_rate * 0.6)\n`
    code += `  }\n`
    code += `}\n`

    return code
  }

  const copyCode = () => {
    navigator.clipboard.writeText(generateCode())
    toast.success('Organism code copied to clipboard!')
  }

  const downloadCode = () => {
    const code = generateCode()
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${organismName}.dna`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Downloaded ${organismName}.dna`)
  }

  const aiEnhance = async () => {
    toast.info('AI enhancement coming soon!')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkle className="text-accent" size={24} weight="duotone" />
              Organism Configuration
            </CardTitle>
            <CardDescription>
              Design your DNA-Lang organism with custom behaviors
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="organism-name">Organism Name</Label>
              <Input
                id="organism-name"
                value={organismName}
                onChange={(e) => setOrganismName(e.target.value)}
                placeholder="MyOrganism"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="domain">Domain</Label>
                <Select value={domain} onValueChange={setDomain}>
                  <SelectTrigger id="domain">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quantum_research">Quantum Research</SelectItem>
                    <SelectItem value="optimization">Optimization</SelectItem>
                    <SelectItem value="simulation">Simulation</SelectItem>
                    <SelectItem value="cryptography">Cryptography</SelectItem>
                    <SelectItem value="machine_learning">Machine Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="security">Security Level</Label>
                <Select value={securityLevel} onValueChange={setSecurityLevel}>
                  <SelectTrigger id="security">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="maximum">Maximum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="evolution-rate">Evolution Rate</Label>
              <Input
                id="evolution-rate"
                type="number"
                step="0.01"
                min="0"
                max="1"
                value={evolutionRate}
                onChange={(e) => setEvolutionRate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="custom-dna">Custom DNA Parameters (optional)</Label>
              <Textarea
                id="custom-dna"
                value={customDNA}
                onChange={(e) => setCustomDNA(e.target.value)}
                placeholder='max_generations: 1000&#10;checkpoint_interval: "5m"'
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Organism Behaviors</CardTitle>
            <CardDescription>
              Define SENSE, ACT, and EVOLVE blocks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="senses">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="senses">
                  SENSES
                  <Badge variant="secondary" className="ml-2">{senses.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="acts">
                  ACTS
                  <Badge variant="secondary" className="ml-2">{acts.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="evolves">
                  EVOLVE
                  <Badge variant="secondary" className="ml-2">{evolves.length}</Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="senses" className="space-y-4 mt-4">
                <Button onClick={addSense} variant="outline" className="w-full gap-2">
                  <Plus size={16} />
                  Add SENSE Block
                </Button>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {senses.map((sense) => (
                      <Card key={sense.id} className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Input
                            value={sense.name}
                            onChange={(e) => {
                              setSenses(senses.map(s => 
                                s.id === sense.id ? { ...s, name: e.target.value } : s
                              ))
                            }}
                            className="w-[200px] h-8 text-sm"
                          />
                          <Button
                            onClick={() => removeSense(sense.id)}
                            variant="ghost"
                            size="sm"
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            placeholder="Source"
                            value={sense.source}
                            onChange={(e) => {
                              setSenses(senses.map(s => 
                                s.id === sense.id ? { ...s, source: e.target.value } : s
                              ))
                            }}
                            className="h-8 text-sm"
                          />
                          <Input
                            placeholder="Frequency"
                            value={sense.frequency}
                            onChange={(e) => {
                              setSenses(senses.map(s => 
                                s.id === sense.id ? { ...s, frequency: e.target.value } : s
                              ))
                            }}
                            className="h-8 text-sm"
                          />
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="acts" className="space-y-4 mt-4">
                <Button onClick={addAct} variant="outline" className="w-full gap-2">
                  <Plus size={16} />
                  Add ACT Block
                </Button>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {acts.map((act) => (
                      <Card key={act.id} className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Input
                            value={act.name}
                            onChange={(e) => {
                              setActs(acts.map(a => 
                                a.id === act.id ? { ...a, name: e.target.value } : a
                              ))
                            }}
                            className="w-[200px] h-8 text-sm"
                          />
                          <Button
                            onClick={() => removeAct(act.id)}
                            variant="ghost"
                            size="sm"
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            placeholder="Operation"
                            value={act.operation}
                            onChange={(e) => {
                              setActs(acts.map(a => 
                                a.id === act.id ? { ...a, operation: e.target.value } : a
                              ))
                            }}
                            className="h-8 text-sm"
                          />
                          <Input
                            placeholder="Target"
                            value={act.target}
                            onChange={(e) => {
                              setActs(acts.map(a => 
                                a.id === act.id ? { ...a, target: e.target.value } : a
                              ))
                            }}
                            className="h-8 text-sm"
                          />
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="evolves" className="space-y-4 mt-4">
                <Button onClick={addEvolve} variant="outline" className="w-full gap-2">
                  <Plus size={16} />
                  Add EVOLVE Policy
                </Button>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {evolves.map((evolve) => (
                      <Card key={evolve.id} className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Input
                            placeholder="Trigger condition"
                            value={evolve.trigger}
                            onChange={(e) => {
                              setEvolves(evolves.map(ev => 
                                ev.id === evolve.id ? { ...ev, trigger: e.target.value } : ev
                              ))
                            }}
                            className="flex-1 h-8 text-sm"
                          />
                          <Button
                            onClick={() => removeEvolve(evolve.id)}
                            variant="ghost"
                            size="sm"
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                        <Input
                          placeholder="Mutation action"
                          value={evolve.mutation}
                          onChange={(e) => {
                            setEvolves(evolves.map(ev => 
                              ev.id === evolve.id ? { ...ev, mutation: e.target.value } : ev
                            ))
                          }}
                          className="h-8 text-sm"
                        />
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Generated Code</CardTitle>
                <CardDescription>
                  Live preview of your DNA-Lang organism
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button onClick={aiEnhance} variant="outline" size="sm" className="gap-2">
                  <Sparkle size={16} />
                  AI Enhance
                </Button>
                <Button onClick={copyCode} variant="outline" size="sm" className="gap-2">
                  <Play size={16} />
                  Copy
                </Button>
                <Button onClick={downloadCode} size="sm" className="gap-2">
                  <Download size={16} />
                  Download
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-300px)]">
              <DNASyntaxHighlighter code={generateCode()} />
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
