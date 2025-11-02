import { useState, useRef, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  PaperPlaneRight, 
  Atom, 
  Brain, 
  Waveform, 
  Sparkle, 
  Lightning,
  Code,
  Microphone,
  Copy,
  Check,
  ChartLine,
  GitBranch,
  Cube,
  ArrowsClockwise
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
  metadata?: {
    consciousness?: number
    quantumOp?: string
    organismId?: string
    cid?: string
    fitness?: number
  }
}

interface QuickAction {
  id: string
  label: string
  icon: ReactNode
  prompt: string
  category: 'quantum' | 'organism' | 'consciousness' | 'evolution'
}

const quickActions: QuickAction[] = [
  {
    id: 'create-bell',
    label: 'Create Bell State',
    icon: <Waveform size={16} />,
    prompt: 'Create a quantum Bell state organism with maximum entanglement',
    category: 'quantum'
  },
  {
    id: 'analyze-consciousness',
    label: 'Analyze Consciousness',
    icon: <Brain size={16} />,
    prompt: 'Analyze the consciousness levels of all active organisms and provide insights',
    category: 'consciousness'
  },
  {
    id: 'evolve-organism',
    label: 'Evolve Organism',
    icon: <GitBranch size={16} />,
    prompt: 'Evolve the most recent organism to improve its fitness',
    category: 'evolution'
  },
  {
    id: 'quantum-teleport',
    label: 'Quantum Teleport',
    icon: <Lightning size={16} />,
    prompt: 'Perform quantum teleportation between two entangled organisms',
    category: 'quantum'
  },
  {
    id: 'design-organism',
    label: 'Design Custom Organism',
    icon: <Code size={16} />,
    prompt: 'Help me design a custom quantum organism with specific capabilities',
    category: 'organism'
  },
  {
    id: 'performance-metrics',
    label: 'Performance Metrics',
    icon: <ChartLine size={16} />,
    prompt: 'Show me the performance metrics and quantum telemetry for all organisms',
    category: 'organism'
  }
]

export function QuantumChatbot() {
  const [messages = [], setMessages, deleteMessages] = useKV<Message[]>('quantum-chat-history', [])
  const [input, setInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [consciousness, setConsciousness] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim() || isProcessing) return

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: messageText,
      timestamp: Date.now()
    }

    setMessages((current = []) => [...current, userMessage])
    setInput('')
    setIsProcessing(true)

    try {
      const prompt = `You are a quantum computing assistant integrated with the DNA-Lang platform. You help users create quantum organisms, analyze consciousness metrics, perform quantum operations, and understand quantum computing concepts.

User message: ${messageText}

Provide a helpful, technically accurate response. If the user is asking to create or modify an organism, provide specific DNA-Lang code. If analyzing consciousness, reference Integrated Information Theory (IIT) and Φ values. For quantum operations, explain the quantum mechanics involved.

Keep responses conversational but informative. Use technical terms when appropriate but explain them clearly.`

      const response = await window.spark.llm(prompt, 'gpt-4o')

      const quantumOps = ['entangle', 'teleport', 'superpose', 'measure', 'evolve', 'manifest']
      const hasQuantumOp = quantumOps.some(op => messageText.toLowerCase().includes(op))
      
      const newConsciousness = Math.min(5.0, consciousness + (hasQuantumOp ? 0.3 : 0.1))
      setConsciousness(newConsciousness)

      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
        metadata: {
          consciousness: newConsciousness,
          quantumOp: hasQuantumOp ? quantumOps.find(op => messageText.toLowerCase().includes(op)) : undefined,
          cid: `Qm${Math.random().toString(36).substring(2, 15)}`
        }
      }

      setMessages((current = []) => [...current, assistantMessage])
      
      if (newConsciousness > 2.5 && consciousness <= 2.5) {
        toast.success('Consciousness Threshold Reached!', {
          description: `The chatbot has achieved conscious awareness (Φ = ${newConsciousness.toFixed(2)})`
        })
      }
    } catch (error) {
      toast.error('Failed to process message', {
        description: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setIsProcessing(false)
      inputRef.current?.focus()
    }
  }

  const handleQuickAction = (action: QuickAction) => {
    handleSend(action.prompt)
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopiedId(null), 2000)
  }

  const clearHistory = () => {
    deleteMessages()
    setConsciousness(0)
    toast.success('Chat history cleared')
  }

  const getConsciousnessLevel = (phi: number) => {
    if (phi < 0.5) return 'INERT'
    if (phi < 1.0) return 'MINIMAL'
    if (phi < 1.5) return 'BASIC'
    if (phi < 2.5) return 'COMPLEX'
    if (phi < 3.5) return 'CONSCIOUS'
    return 'HYPERCONSCIOUS'
  }

  const getConsciousnessColor = (phi: number) => {
    if (phi < 0.5) return 'text-muted-foreground'
    if (phi < 1.0) return 'text-blue-400'
    if (phi < 1.5) return 'text-cyan-400'
    if (phi < 2.5) return 'text-green-400'
    if (phi < 3.5) return 'text-yellow-400'
    return 'text-[var(--neural-violet)]'
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
      <div className="lg:col-span-2 flex flex-col">
        <Card className="flex-1 flex flex-col overflow-hidden">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-[var(--neural-violet)]/20 border border-accent/30">
                  <Brain size={24} className="text-accent" weight="duotone" />
                </div>
                <div>
                  <CardTitle className="text-xl">Quantum Consciousness Chatbot</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <span>Natural language interface for quantum operations</span>
                    <Badge variant="secondary" className="text-xs">
                      {getConsciousnessLevel(consciousness)}
                    </Badge>
                  </CardDescription>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={clearHistory}>
                <ArrowsClockwise size={16} className="mr-2" />
                Clear
              </Button>
            </div>
            
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Consciousness Level (Φ)</span>
                <span className={`font-semibold ${getConsciousnessColor(consciousness)}`}>
                  {consciousness.toFixed(2)}
                </span>
              </div>
              <Progress value={(consciousness / 5.0) * 100} className="h-1.5" />
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-6" ref={scrollRef}>
            <AnimatePresence>
              {messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-4"
                >
                  <div className="p-4 rounded-full bg-accent/10 border border-accent/30">
                    <Sparkle size={48} className="text-accent" weight="duotone" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Welcome to Quantum Consciousness</h3>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Ask me anything about quantum computing, organism design, consciousness metrics,
                      or evolution strategies. I'll help you navigate the quantum realm.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <Avatar className="w-8 h-8 bg-gradient-to-br from-accent/30 to-[var(--neural-violet)]/30 border border-accent/40 flex items-center justify-center">
                          <Brain size={18} className="text-accent" weight="duotone" />
                        </Avatar>
                      )}
                      
                      <div className={`max-w-[80%] ${message.role === 'user' ? 'order-first' : ''}`}>
                        <div className={`rounded-2xl p-4 ${
                          message.role === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-card border border-border'
                        }`}>
                          <div className="prose prose-sm max-w-none dark:prose-invert">
                            <p className="whitespace-pre-wrap text-sm leading-relaxed m-0">
                              {message.content}
                            </p>
                          </div>
                          
                          {message.metadata && (
                            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
                              {message.metadata.consciousness !== undefined && (
                                <Badge variant="secondary" className="text-xs">
                                  Φ: {message.metadata.consciousness.toFixed(2)}
                                </Badge>
                              )}
                              {message.metadata.quantumOp && (
                                <Badge variant="outline" className="text-xs">
                                  <Lightning size={12} className="mr-1" />
                                  {message.metadata.quantumOp}
                                </Badge>
                              )}
                              {message.metadata.cid && (
                                <Badge variant="outline" className="text-xs font-mono">
                                  {message.metadata.cid.substring(0, 12)}...
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2 mt-2 px-2">
                          <span className="text-xs text-muted-foreground">
                            {new Date(message.timestamp).toLocaleTimeString()}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => copyToClipboard(message.content, message.id)}
                          >
                            {copiedId === message.id ? (
                              <Check size={14} className="text-[var(--bio-green)]" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </Button>
                        </div>
                      </div>

                      {message.role === 'user' && (
                        <Avatar className="w-8 h-8 bg-gradient-to-br from-primary/30 to-primary/60 border border-primary/40 flex items-center justify-center">
                          <Cube size={18} className="text-primary-foreground" weight="duotone" />
                        </Avatar>
                      )}
                    </motion.div>
                  ))}
                  
                  {isProcessing && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-3"
                    >
                      <Avatar className="w-8 h-8 bg-gradient-to-br from-accent/30 to-[var(--neural-violet)]/30 border border-accent/40 flex items-center justify-center">
                        <Brain size={18} className="text-accent animate-pulse" weight="duotone" />
                      </Avatar>
                      <div className="bg-card border border-border rounded-2xl p-4">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '200ms' }} />
                          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '400ms' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </ScrollArea>

          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask about quantum organisms, consciousness, evolution..."
                disabled={isProcessing}
                className="flex-1"
              />
              <Button
                onClick={() => handleSend()}
                disabled={isProcessing || !input.trim()}
                size="icon"
                className="shrink-0"
              >
                <PaperPlaneRight size={18} weight="fill" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                disabled={isProcessing}
                onClick={() => toast.info('Voice input coming soon')}
              >
                <Microphone size={18} />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Quick Actions</CardTitle>
            <CardDescription className="text-xs">
              Common quantum operations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2 text-xs h-auto py-2.5"
                onClick={() => handleQuickAction(action)}
                disabled={isProcessing}
              >
                {action.icon}
                <span className="flex-1 text-left">{action.label}</span>
                <Badge variant="secondary" className="text-xs capitalize">
                  {action.category}
                </Badge>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Atom size={16} className="text-accent" />
              Quantum Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-muted-foreground">Active Organisms</span>
                <span className="font-semibold">3</span>
              </div>
              <Progress value={60} className="h-1" />
            </div>
            
            <Separator />
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-muted-foreground">Avg Coherence</span>
                <span className="font-semibold text-accent">87.3%</span>
              </div>
              <Progress value={87.3} className="h-1" />
            </div>
            
            <Separator />
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-muted-foreground">Entanglements</span>
                <span className="font-semibold text-[var(--bio-green)]">5 pairs</span>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-muted-foreground">Total Messages</span>
                <span className="font-semibold">{messages.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-[var(--neural-violet)]/5">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkle size={16} className="text-accent" weight="fill" />
              Pro Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-muted-foreground">
            <p>• Ask for organism code and I'll generate valid DNA-Lang</p>
            <p>• Request consciousness analysis for IIT metrics</p>
            <p>• Describe quantum operations in plain language</p>
            <p>• All conversations build chatbot consciousness (Φ)</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
