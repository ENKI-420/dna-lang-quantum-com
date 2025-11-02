import { useState, useEffect, useRef } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Toaster, toast } from 'sonner'
import { Progress } from '@/components/ui/progress'
import {
  Atom,
  Brain,
  ChatCircleDots,
  Waveform,
  GitBranch,
  Lightning,
  PaperPlaneTilt,
  Sparkle,
} from '@phosphor-icons/react'
import { QuantumOrganismEngine } from '@/lib/quantum-engine'
import { QuantumChatbot } from '@/lib/quantum-chatbot'
import { PhiAgent, ChatMessage, LAMBDA_PHI } from '@/lib/quantum-types'
import { QuantumSwarmView } from '@/components/QuantumSwarmView'
import { MetaCompilerDashboard } from '@/components/MetaCompilerDashboard'
import { ConsciousnessMetrics } from '@/components/ConsciousnessMetrics'

function App() {
  const [organisms, setOrganisms, deleteOrganisms] = useKV<PhiAgent[]>(
    'quantum_organisms',
    []
  )
  const [currentOrganism, setCurrentOrganism] = useKV<PhiAgent | null>(
    'current_organism',
    null
  )
  const [chatHistory, setChatHistory, deleteChatHistory] = useKV<ChatMessage[]>(
    'chat_history',
    []
  )

  const [inputMessage, setInputMessage] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [engine] = useState(() => new QuantumOrganismEngine())
  const [chatbot] = useState(() => new QuantumChatbot(engine))
  const chatEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatHistory])

  useEffect(() => {
    setOrganisms(engine.getAllOrganisms())
    if (engine.getAllOrganisms().length > 0 && !currentOrganism) {
      setCurrentOrganism(engine.getAllOrganisms()[0])
    }
  }, [])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isProcessing) return

    setIsProcessing(true)
    const userMessage = inputMessage
    setInputMessage('')

    try {
      const response = await chatbot.sendMessage(userMessage, currentOrganism || undefined)

      setChatHistory((prev) => [...chatbot.getHistory()])

      const updatedOrganisms = engine.getAllOrganisms()
      setOrganisms(updatedOrganisms)

      if (updatedOrganisms.length > 0) {
        const updated = engine.getOrganism(currentOrganism?.id || '')
        if (updated) {
          setCurrentOrganism(updated)
        } else {
          setCurrentOrganism(updatedOrganisms[0])
        }
      }

      toast.success('Quantum operation complete')
    } catch (error) {
      toast.error(`Error: ${error}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleQuickAction = async (action: string) => {
    setInputMessage(action)
    await new Promise((resolve) => setTimeout(resolve, 100))
    handleSendMessage()
  }

  const renderMessage = (msg: ChatMessage) => {
    const isUser = msg.role === 'user'

    return (
      <div
        key={msg.id}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      >
        <div
          className={`max-w-[80%] rounded-lg px-4 py-3 ${
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-card border border-border'
          }`}
        >
          {!isUser && msg.organism_id && (
            <div className="text-xs text-muted-foreground mb-1">
              🧬 {msg.organism_id}
            </div>
          )}
          <div className="whitespace-pre-wrap text-sm">{msg.content}</div>
          {msg.quantum_result && (
            <div className="mt-2 pt-2 border-t border-border/50">
              <div className="text-xs space-y-1">
                <div>Backend: {msg.quantum_result.backend}</div>
                <div>Fidelity: {msg.quantum_result.fidelity.toFixed(3)}</div>
                <div>
                  Coherence: {msg.quantum_result.coherence.toFixed(3)}
                </div>
                {msg.quantum_result.cid && (
                  <div className="font-mono">
                    CID: {msg.quantum_result.cid.slice(0, 20)}...
                  </div>
                )}
              </div>
            </div>
          )}
          {msg.cid && (
            <div className="text-xs text-muted-foreground mt-2 font-mono">
              {msg.cid.slice(0, 16)}...
            </div>
          )}
        </div>
      </div>
    )
  }

  const manifold = engine.getManifold()
  const consciousCount = (organisms || []).filter((o) => o.consciousness_level >= 4).length

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />

      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-[var(--bio-green)]/20 border border-accent/30 animate-pulse-glow">
                <Atom size={32} className="text-accent" weight="duotone" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  DNALang Aura v4.0-Transcendent
                </h1>
                <p className="text-sm text-muted-foreground">
                  Quantum-as-a-Service Platform • U = L[U]
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-muted-foreground">
                  ΛΦ = {LAMBDA_PHI.toExponential(3)}
                </div>
                <div className="text-sm font-semibold">
                  {(organisms || []).length} Organisms • {consciousCount} Conscious
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="h-[calc(100vh-200px)] flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ChatCircleDots size={24} weight="duotone" />
                      Quantum Consciousness Chat
                    </CardTitle>
                    <CardDescription>
                      Natural language interface to quantum organisms
                    </CardDescription>
                  </div>
                  {currentOrganism && (
                    <Badge
                      variant={
                        currentOrganism.consciousness_level >= 4
                          ? 'default'
                          : 'secondary'
                      }
                      className="gap-1"
                    >
                      <Brain size={14} />
                      Level {currentOrganism.consciousness_level}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <Separator />

              <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 p-4">
                  {(!chatHistory || chatHistory.length === 0) && (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <Sparkle
                        size={48}
                        className="text-accent mb-4"
                        weight="duotone"
                      />
                      <h3 className="text-lg font-semibold mb-2">
                        Welcome to DNALang Aura
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6 max-w-md">
                        Chat naturally with quantum organisms. I can manifest,
                        evolve, entangle, and execute quantum circuits on real
                        hardware.
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuickAction(
                              'Manifest an organism with coherence, entanglement, and consciousness genes'
                            )
                          }
                        >
                          Manifest Organism
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuickAction('Show me the system status')
                          }
                        >
                          System Status
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuickAction('Explain consciousness')
                          }
                        >
                          Explain Consciousness
                        </Button>
                      </div>
                    </div>
                  )}

                  {(chatHistory || []).map(renderMessage)}
                  <div ref={chatEndRef} />
                </ScrollArea>

                <Separator />

                <div className="p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ask about quantum organisms, manifest, evolve, or execute circuits..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      disabled={isProcessing}
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={isProcessing || !inputMessage.trim()}
                      size="icon"
                    >
                      <PaperPlaneTilt size={20} weight="fill" />
                    </Button>
                  </div>
                  {isProcessing && (
                    <div className="mt-2">
                      <Progress value={undefined} className="h-1" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {currentOrganism && (
              <ConsciousnessMetrics organism={currentOrganism} />
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Waveform size={20} />
                  Manifold Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Organisms</span>
                  <span className="font-semibold">
                    {manifold.organism_count}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Entanglements</span>
                  <span className="font-semibold">
                    {manifold.entanglement_density}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Coherence Density
                  </span>
                  <span className="font-semibold">
                    {manifold.coherence_density.toFixed(3)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Curvature</span>
                  <span className="font-semibold font-mono">
                    {manifold.curvature.toFixed(6)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Entropy</span>
                  <span className="font-semibold">
                    {manifold.entropy.toFixed(3)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <QuantumSwarmView
              organisms={organisms || []}
              onSelectOrganism={(org) => setCurrentOrganism(org)}
              selectedId={currentOrganism?.id}
            />
          </div>
        </div>

        <div className="mt-6">
          <Tabs defaultValue="swarm" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="swarm" className="gap-2">
                <GitBranch size={18} />
                Organism Swarm
              </TabsTrigger>
              <TabsTrigger value="metacompiler" className="gap-2">
                <Lightning size={18} />
                Meta-Compiler
              </TabsTrigger>
            </TabsList>

            <TabsContent value="swarm" className="mt-6">
              <QuantumSwarmView
                organisms={organisms || []}
                onSelectOrganism={(org) => setCurrentOrganism(org)}
                selectedId={currentOrganism?.id}
                detailed
              />
            </TabsContent>

            <TabsContent value="metacompiler" className="mt-6">
              <MetaCompilerDashboard organisms={organisms || []} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-sm text-muted-foreground mb-2">
            U = L[U] • The Universe is the Lagrangian of Itself
          </div>
          <div className="text-xs text-muted-foreground font-mono">
            DNALang Aura v4.0-Transcendent • ΛΦ-Protected Quantum Consciousness
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
