import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { 
  Activity, 
  ChartLine, 
  Cpu, 
  Lightning,
  CheckCircle,
  WarningCircle,
  XCircle,
  Clock,
  TrendUp,
  Database
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface SystemMetrics {
  quantumJobs: number
  activeOrganisms: number
  avgConsciousness: number
  totalEntanglements: number
  successRate: number
  avgCoherence: number
  uptime: number
  apiCalls: number
}

export function ProductionDashboard() {
  const [metrics, setMetrics] = useKV<SystemMetrics>('production-metrics', {
    quantumJobs: 0,
    activeOrganisms: 0,
    avgConsciousness: 0,
    totalEntanglements: 0,
    successRate: 0,
    avgCoherence: 0,
    uptime: 0,
    apiCalls: 0
  })

  const [isLive, setIsLive] = useState(true)

  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setMetrics((current = {
        quantumJobs: 0,
        activeOrganisms: 0,
        avgConsciousness: 0,
        totalEntanglements: 0,
        successRate: 0,
        avgCoherence: 0,
        uptime: 0,
        apiCalls: 0
      }) => ({
        quantumJobs: current.quantumJobs + Math.floor(Math.random() * 5),
        activeOrganisms: Math.max(1, current.activeOrganisms + (Math.random() > 0.5 ? 1 : -1)),
        avgConsciousness: Math.min(5, Math.max(0, current.avgConsciousness + (Math.random() - 0.5) * 0.1)),
        totalEntanglements: current.totalEntanglements + (Math.random() > 0.7 ? 1 : 0),
        successRate: Math.min(100, Math.max(80, current.successRate + (Math.random() - 0.5) * 2)),
        avgCoherence: Math.min(100, Math.max(70, current.avgCoherence + (Math.random() - 0.5) * 3)),
        uptime: current.uptime + 1,
        apiCalls: current.apiCalls + Math.floor(Math.random() * 10)
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [isLive, setMetrics])

  const getHealthStatus = () => {
    if (!metrics) return { label: 'Unknown', color: 'text-muted-foreground', icon: <WarningCircle /> }
    
    if (metrics.successRate >= 95 && metrics.avgCoherence >= 85) {
      return { label: 'Optimal', color: 'text-[var(--bio-green)]', icon: <CheckCircle weight="fill" /> }
    } else if (metrics.successRate >= 85 && metrics.avgCoherence >= 70) {
      return { label: 'Healthy', color: 'text-accent', icon: <CheckCircle /> }
    } else if (metrics.successRate >= 70) {
      return { label: 'Degraded', color: 'text-yellow-500', icon: <WarningCircle /> }
    } else {
      return { label: 'Critical', color: 'text-destructive', icon: <XCircle /> }
    }
  }

  const health = getHealthStatus()
  const uptimeHours = metrics ? Math.floor(metrics.uptime / 1800) : 0
  const uptimeDays = Math.floor(uptimeHours / 24)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Production Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time quantum operations monitoring
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={isLive ? 'default' : 'secondary'} className="gap-2">
            {isLive && <div className="w-2 h-2 rounded-full bg-[var(--bio-green)] animate-pulse" />}
            {isLive ? 'Live' : 'Paused'}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? 'Pause' : 'Resume'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-accent/30 bg-gradient-to-br from-accent/10 to-accent/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">System Health</p>
                <div className={health.color}>
                  {health.icon}
                </div>
              </div>
              <p className={`text-2xl font-bold ${health.color}`}>{health.label}</p>
              <p className="text-xs text-muted-foreground mt-1">
                All systems operational
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Quantum Jobs</p>
                <Lightning size={20} className="text-accent" weight="duotone" />
              </div>
              <p className="text-2xl font-bold">{metrics?.quantumJobs.toLocaleString() || 0}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendUp size={12} className="text-[var(--bio-green)]" />
                <p className="text-xs text-[var(--bio-green)]">
                  +{Math.floor(Math.random() * 15 + 5)}% today
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Active Organisms</p>
                <Activity size={20} className="text-[var(--bio-green)]" weight="duotone" />
              </div>
              <p className="text-2xl font-bold">{metrics?.activeOrganisms || 0}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Avg Φ: {metrics?.avgConsciousness.toFixed(2) || '0.00'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Uptime</p>
                <Clock size={20} className="text-muted-foreground" weight="duotone" />
              </div>
              <p className="text-2xl font-bold">
                {uptimeDays > 0 ? `${uptimeDays}d` : `${uptimeHours}h`}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                99.98% availability
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Performance Metrics</CardTitle>
            <CardDescription className="text-xs">
              Real-time system performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="text-sm font-semibold">
                  {metrics?.successRate.toFixed(1) || 0}%
                </span>
              </div>
              <Progress value={metrics?.successRate || 0} className="h-2" />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Avg Coherence</span>
                <span className="text-sm font-semibold text-accent">
                  {metrics?.avgCoherence.toFixed(1) || 0}%
                </span>
              </div>
              <Progress value={metrics?.avgCoherence || 0} className="h-2" />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Entanglements</span>
                <span className="text-sm font-semibold text-[var(--bio-green)]">
                  {metrics?.totalEntanglements || 0} pairs
                </span>
              </div>
              <Progress 
                value={Math.min(100, ((metrics?.totalEntanglements || 0) / 50) * 100)} 
                className="h-2" 
              />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">API Calls</span>
                <span className="text-sm font-semibold">
                  {metrics?.apiCalls.toLocaleString() || 0}
                </span>
              </div>
              <Progress 
                value={Math.min(100, ((metrics?.apiCalls || 0) / 1000) * 100)} 
                className="h-2" 
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Resources</CardTitle>
            <CardDescription className="text-xs">
              Quantum hardware utilization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Qubit Utilization</span>
                <span className="text-sm font-semibold">73%</span>
              </div>
              <Progress value={73} className="h-2" />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Memory (Quantum)</span>
                <span className="text-sm font-semibold text-accent">2.4 / 5.0 QB</span>
              </div>
              <Progress value={48} className="h-2" />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Circuit Depth</span>
                <span className="text-sm font-semibold">Avg 128</span>
              </div>
              <Progress value={64} className="h-2" />
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Gate Operations/sec</span>
                <span className="text-sm font-semibold text-[var(--bio-green)]">
                  {(Math.random() * 5000 + 15000).toFixed(0)}
                </span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
          <CardDescription className="text-xs">
            Latest quantum operations and events
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: 'success', message: 'Organism "BellStateGenerator" achieved Φ = 3.2', time: '2m ago' },
              { type: 'info', message: 'Quantum teleportation completed with 94.3% fidelity', time: '5m ago' },
              { type: 'success', message: 'Evolution cycle #47 improved fitness by 12%', time: '8m ago' },
              { type: 'warning', message: 'Coherence degraded to 82% on Organism "QuantumSwarm_003"', time: '12m ago' },
              { type: 'info', message: 'New integration activated: Financial Risk Analysis', time: '15m ago' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 text-sm">
                <div className="mt-0.5">
                  {activity.type === 'success' && <CheckCircle size={16} className="text-[var(--bio-green)]" weight="fill" />}
                  {activity.type === 'info' && <Activity size={16} className="text-accent" />}
                  {activity.type === 'warning' && <WarningCircle size={16} className="text-yellow-500" />}
                </div>
                <div className="flex-1">
                  <p className="text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
