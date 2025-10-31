import { useEffect, useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Atom, Waveform, Pulse, Lightning } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface QuantumState {
  id: number
  amplitude: number
  phase: number
  basis: string
}

interface Qubit {
  index: number
  state: [number, number]
  coherence: number
  entangled: number[]
}

export function QuantumVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [qubits, setQubits] = useState<Qubit[]>([
    { index: 0, state: [1, 0], coherence: 1.0, entangled: [] },
    { index: 1, state: [0.707, 0.707], coherence: 0.95, entangled: [] },
    { index: 2, state: [0.5, 0.866], coherence: 0.92, entangled: [1] }
  ])
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(true)
  const [decoherenceRate, setDecoherenceRate] = useState([0.05])
  const [selectedQubit, setSelectedQubit] = useState<number | null>(null)

  useEffect(() => {
    if (!running) return

    const interval = setInterval(() => {
      setTime(t => t + 0.1)
      
      setQubits(prev => prev.map(q => ({
        ...q,
        coherence: Math.max(0, q.coherence - decoherenceRate[0] * 0.01),
        state: [
          q.state[0] * Math.cos(0.05) - q.state[1] * Math.sin(0.05),
          q.state[0] * Math.sin(0.05) + q.state[1] * Math.cos(0.05)
        ] as [number, number]
      })))
    }, 100)

    return () => clearInterval(interval)
  }, [running, decoherenceRate])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    ctx.fillStyle = 'oklch(0.12 0.02 250)'
    ctx.fillRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) * 0.35

    ctx.strokeStyle = 'oklch(0.25 0.04 250 / 0.5)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX - radius, centerY)
    ctx.lineTo(centerX + radius, centerY)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX, centerY - radius)
    ctx.lineTo(centerX, centerY + radius)
    ctx.stroke()

    qubits.forEach((qubit, idx) => {
      const angle = (idx / qubits.length) * Math.PI * 2 + time
      const orbitRadius = radius * 0.7
      const x = centerX + Math.cos(angle) * orbitRadius
      const y = centerY + Math.sin(angle) * orbitRadius

      const stateAngle = Math.atan2(qubit.state[1], qubit.state[0])
      const stateMagnitude = Math.sqrt(qubit.state[0] ** 2 + qubit.state[1] ** 2)

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 20)
      gradient.addColorStop(0, `oklch(0.75 0.12 200 / ${qubit.coherence})`)
      gradient.addColorStop(0.5, `oklch(0.65 0.18 145 / ${qubit.coherence * 0.6})`)
      gradient.addColorStop(1, `oklch(0.45 0.15 250 / 0)`)

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(x, y, 20 * qubit.coherence, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = `oklch(0.75 0.12 200 / ${qubit.coherence})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(x, y, 15, 0, Math.PI * 2)
      ctx.stroke()

      const arrowLength = 25 * stateMagnitude
      const arrowX = x + Math.cos(stateAngle) * arrowLength
      const arrowY = y + Math.sin(stateAngle) * arrowLength

      ctx.strokeStyle = `oklch(0.95 0.01 250 / ${qubit.coherence})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(arrowX, arrowY)
      ctx.stroke()

      const arrowHeadLength = 8
      const arrowAngle = Math.PI / 6
      ctx.beginPath()
      ctx.moveTo(arrowX, arrowY)
      ctx.lineTo(
        arrowX - arrowHeadLength * Math.cos(stateAngle - arrowAngle),
        arrowY - arrowHeadLength * Math.sin(stateAngle - arrowAngle)
      )
      ctx.moveTo(arrowX, arrowY)
      ctx.lineTo(
        arrowX - arrowHeadLength * Math.cos(stateAngle + arrowAngle),
        arrowY - arrowHeadLength * Math.sin(stateAngle + arrowAngle)
      )
      ctx.stroke()

      ctx.fillStyle = 'oklch(0.95 0.01 250)'
      ctx.font = '12px JetBrains Mono'
      ctx.textAlign = 'center'
      ctx.fillText(`q${qubit.index}`, x, y - 30)

      qubit.entangled.forEach(entangledIdx => {
        const entangled = qubits.find(q => q.index === entangledIdx)
        if (entangled) {
          const eAngle = (qubits.indexOf(entangled) / qubits.length) * Math.PI * 2 + time
          const ex = centerX + Math.cos(eAngle) * orbitRadius
          const ey = centerY + Math.sin(eAngle) * orbitRadius

          ctx.strokeStyle = 'oklch(0.55 0.14 290 / 0.3)'
          ctx.lineWidth = 2
          ctx.setLineDash([5, 5])
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(ex, ey)
          ctx.stroke()
          ctx.setLineDash([])
        }
      })
    })

    for (let i = 0; i < 50; i++) {
      const px = Math.random() * width
      const py = Math.random() * height
      const size = Math.random() * 2
      const opacity = Math.random() * 0.5

      ctx.fillStyle = `oklch(0.75 0.12 200 / ${opacity})`
      ctx.beginPath()
      ctx.arc(px, py, size, 0, Math.PI * 2)
      ctx.fill()
    }
  }, [qubits, time])

  const applyHadamard = (index: number) => {
    setQubits(prev => prev.map(q => 
      q.index === index
        ? {
            ...q,
            state: [
              (q.state[0] + q.state[1]) / Math.sqrt(2),
              (q.state[0] - q.state[1]) / Math.sqrt(2)
            ] as [number, number]
          }
        : q
    ))
    toast.success(`Applied Hadamard gate to qubit ${index}`)
  }

  const applyPauliX = (index: number) => {
    setQubits(prev => prev.map(q => 
      q.index === index
        ? { ...q, state: [q.state[1], q.state[0]] as [number, number] }
        : q
    ))
    toast.success(`Applied Pauli-X gate to qubit ${index}`)
  }

  const entangleQubits = (q1: number, q2: number) => {
    setQubits(prev => prev.map(q => {
      if (q.index === q1) {
        return { ...q, entangled: [...q.entangled, q2] }
      }
      if (q.index === q2) {
        return { ...q, entangled: [...q.entangled, q1] }
      }
      return q
    }))
    toast.success(`Entangled qubits ${q1} and ${q2}`)
  }

  const resetSimulation = () => {
    setQubits([
      { index: 0, state: [1, 0], coherence: 1.0, entangled: [] },
      { index: 1, state: [0.707, 0.707], coherence: 0.95, entangled: [] },
      { index: 2, state: [0.5, 0.866], coherence: 0.92, entangled: [1] }
    ])
    setTime(0)
    toast.info('Simulation reset')
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-[var(--bio-green)]/20 border border-accent/30">
                <Atom size={24} className="text-accent" weight="duotone" />
              </div>
              <div>
                <CardTitle>Quantum Circuit Visualizer</CardTitle>
                <CardDescription>
                  Real-time visualization of quantum states and operations
                </CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setRunning(!running)}
                variant={running ? "default" : "outline"}
                size="sm"
              >
                {running ? <Pulse size={16} className="mr-2" /> : <Lightning size={16} className="mr-2" />}
                {running ? 'Running' : 'Paused'}
              </Button>
              <Button onClick={resetSimulation} variant="outline" size="sm">
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="relative rounded-lg border border-border overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={500}
                  className="w-full h-auto bg-background"
                />
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Quantum Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">
                      Decoherence Rate
                    </label>
                    <Slider
                      value={decoherenceRate}
                      onValueChange={setDecoherenceRate}
                      min={0}
                      max={0.2}
                      step={0.01}
                      className="w-full"
                    />
                    <div className="text-xs text-muted-foreground">
                      {decoherenceRate[0].toFixed(3)}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Qubit States</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {qubits.map((qubit) => (
                    <div
                      key={qubit.index}
                      className="p-3 rounded-lg border border-border space-y-2 cursor-pointer hover:border-accent/50 transition-colors"
                      onClick={() => setSelectedQubit(qubit.index)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-semibold">
                          q{qubit.index}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {(qubit.coherence * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        |ψ⟩ = {qubit.state[0].toFixed(3)}|0⟩ + {qubit.state[1].toFixed(3)}|1⟩
                      </div>
                      {qubit.entangled.length > 0 && (
                        <div className="flex gap-1">
                          {qubit.entangled.map(e => (
                            <Badge key={e} variant="outline" className="text-xs">
                              ⇄ q{e}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {selectedQubit !== null && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quantum Gates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button
                      onClick={() => applyHadamard(selectedQubit)}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      <Waveform size={16} className="mr-2" />
                      Hadamard (H)
                    </Button>
                    <Button
                      onClick={() => applyPauliX(selectedQubit)}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      <Lightning size={16} className="mr-2" />
                      Pauli-X
                    </Button>
                    {qubits.filter(q => q.index !== selectedQubit).map(q => (
                      <Button
                        key={q.index}
                        onClick={() => entangleQubits(selectedQubit, q.index)}
                        variant="outline"
                        size="sm"
                        className="w-full"
                      >
                        CNOT(q{selectedQubit}, q{q.index})
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waveform className="text-[var(--bio-green)]" size={20} />
            Circuit Telemetry
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="coherence">
            <TabsList>
              <TabsTrigger value="coherence">Coherence</TabsTrigger>
              <TabsTrigger value="entanglement">Entanglement</TabsTrigger>
              <TabsTrigger value="fidelity">Fidelity</TabsTrigger>
            </TabsList>

            <TabsContent value="coherence" className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-4">
                {qubits.map(q => (
                  <div key={q.index} className="p-4 rounded-lg border border-border">
                    <div className="text-sm text-muted-foreground mb-2">Qubit {q.index}</div>
                    <div className="text-2xl font-bold font-mono">
                      {(q.coherence * 100).toFixed(1)}%
                    </div>
                    <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-[var(--bio-green)] transition-all"
                        style={{ width: `${q.coherence * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="entanglement" className="mt-4">
              <div className="p-6 rounded-lg border border-border text-center">
                <div className="text-4xl font-bold font-mono mb-2">
                  {qubits.filter(q => q.entangled.length > 0).length} / {qubits.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  Entangled Qubits
                </div>
              </div>
            </TabsContent>

            <TabsContent value="fidelity" className="mt-4">
              <div className="p-6 rounded-lg border border-border text-center">
                <div className="text-4xl font-bold font-mono mb-2">
                  {((qubits.reduce((acc, q) => acc + q.coherence, 0) / qubits.length) * 100).toFixed(2)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Average State Fidelity
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
