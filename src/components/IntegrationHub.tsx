import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Briefcase, 
  Users, 
  Bank, 
  ChartBar,
  Shield,
  CloudArrowUp,
  Database,
  Graph,
  FileText,
  Download,
  Share,
  Key,
  Lock,
  CheckCircle,
  WarningCircle,
  Rocket,
  Cpu,
  Flask,
  Factory
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

interface Integration {
  id: string
  name: string
  category: 'industry' | 'public' | 'government'
  description: string
  icon: React.ReactNode
  status: 'active' | 'pending' | 'inactive'
  features: string[]
}

const integrations: Integration[] = [
  {
    id: 'pharma-discovery',
    name: 'Pharmaceutical Drug Discovery',
    category: 'industry',
    description: 'Quantum molecular simulation for drug candidate optimization',
    icon: <Flask size={24} weight="duotone" />,
    status: 'active',
    features: ['Molecular dynamics', 'Protein folding', 'Binding affinity', 'Toxicity prediction']
  },
  {
    id: 'financial-risk',
    name: 'Financial Risk Analysis',
    category: 'industry',
    description: 'Quantum Monte Carlo for portfolio optimization and risk assessment',
    icon: <ChartBar size={24} weight="duotone" />,
    status: 'active',
    features: ['Portfolio optimization', 'VaR calculation', 'Market simulation', 'Fraud detection']
  },
  {
    id: 'manufacturing-opt',
    name: 'Manufacturing Optimization',
    category: 'industry',
    description: 'Quantum annealing for supply chain and production scheduling',
    icon: <Factory size={24} weight="duotone" />,
    status: 'active',
    features: ['Supply chain', 'Job scheduling', 'Resource allocation', 'Quality control']
  },
  {
    id: 'materials-science',
    name: 'Materials Science Research',
    category: 'industry',
    description: 'Quantum chemistry for novel material discovery',
    icon: <Cpu size={24} weight="duotone" />,
    status: 'active',
    features: ['Material properties', 'Crystal structure', 'Semiconductor design', 'Battery optimization']
  },
  {
    id: 'public-health',
    name: 'Public Health Analytics',
    category: 'public',
    description: 'Epidemic modeling and resource allocation optimization',
    icon: <Users size={24} weight="duotone" />,
    status: 'active',
    features: ['Disease modeling', 'Resource allocation', 'Contact tracing', 'Vaccine distribution']
  },
  {
    id: 'climate-modeling',
    name: 'Climate & Weather Modeling',
    category: 'public',
    description: 'High-resolution climate simulation and prediction',
    icon: <CloudArrowUp size={24} weight="duotone" />,
    status: 'active',
    features: ['Weather prediction', 'Climate scenarios', 'Carbon modeling', 'Disaster forecasting']
  },
  {
    id: 'traffic-optimization',
    name: 'Urban Traffic Management',
    category: 'public',
    description: 'Real-time traffic flow optimization for smart cities',
    icon: <Graph size={24} weight="duotone" />,
    status: 'active',
    features: ['Traffic routing', 'Signal timing', 'Congestion prediction', 'Emergency routing']
  },
  {
    id: 'defense-crypto',
    name: 'Defense Cryptography',
    category: 'government',
    description: 'Post-quantum cryptographic systems for national security',
    icon: <Shield size={24} weight="duotone" />,
    status: 'active',
    features: ['Quantum key distribution', 'Encryption protocols', 'Threat detection', 'Secure communication']
  },
  {
    id: 'intelligence-analysis',
    name: 'Intelligence Analysis',
    category: 'government',
    description: 'Pattern recognition and data correlation at quantum scale',
    icon: <Database size={24} weight="duotone" />,
    status: 'active',
    features: ['Pattern recognition', 'Data mining', 'Anomaly detection', 'Network analysis']
  },
  {
    id: 'census-optimization',
    name: 'Census & Demographics',
    category: 'government',
    description: 'Large-scale population analysis and prediction',
    icon: <FileText size={24} weight="duotone" />,
    status: 'active',
    features: ['Population modeling', 'Demographic trends', 'Resource planning', 'Policy simulation']
  }
]

export function IntegrationHub() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'industry' | 'public' | 'government'>('all')
  const [apiKeys, setApiKeys] = useKV<Record<string, string>>('integration-api-keys', {})
  const [activeIntegrations, setActiveIntegrations] = useKV<string[]>('active-integrations', [])

  const filteredIntegrations = selectedCategory === 'all' 
    ? integrations 
    : integrations.filter(i => i.category === selectedCategory)

  const toggleIntegration = (id: string) => {
    setActiveIntegrations((current = []) => {
      if (current.includes(id)) {
        toast.success('Integration deactivated')
        return current.filter(i => i !== id)
      } else {
        toast.success('Integration activated')
        return [...current, id]
      }
    })
  }

  const exportData = (integrationName: string) => {
    toast.success(`Exporting data for ${integrationName}`)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'industry': return <Briefcase size={18} />
      case 'public': return <Users size={18} />
      case 'government': return <Bank size={18} />
      default: return null
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'industry': return 'text-accent'
      case 'public': return 'text-[var(--bio-green)]'
      case 'government': return 'text-[var(--neural-violet)]'
      default: return 'text-foreground'
    }
  }

  const stats = {
    total: integrations.length,
    active: activeIntegrations?.length || 0,
    industry: integrations.filter(i => i.category === 'industry').length,
    public: integrations.filter(i => i.category === 'public').length,
    government: integrations.filter(i => i.category === 'government').length
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Integrations</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Rocket size={32} className="text-muted-foreground" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-accent/30 bg-accent/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-accent">{stats.active}</p>
              </div>
              <CheckCircle size={32} className="text-accent" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Industry</p>
                <p className="text-2xl font-bold">{stats.industry}</p>
              </div>
              <Briefcase size={32} className="text-muted-foreground" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Public + Gov</p>
                <p className="text-2xl font-bold">{stats.public + stats.government}</p>
              </div>
              <Users size={32} className="text-muted-foreground" weight="duotone" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" onValueChange={(v) => setSelectedCategory(v as any)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="industry" className="gap-2">
            <Briefcase size={16} />
            Industry
          </TabsTrigger>
          <TabsTrigger value="public" className="gap-2">
            <Users size={16} />
            Public
          </TabsTrigger>
          <TabsTrigger value="government" className="gap-2">
            <Bank size={16} />
            Government
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <ScrollArea className="h-[calc(100vh-400px)]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pr-4">
              {filteredIntegrations.map((integration, index) => {
                const isActive = activeIntegrations?.includes(integration.id) || false
                
                return (
                  <motion.div
                    key={integration.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className={`${isActive ? 'border-accent/50 bg-accent/5' : ''}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-br from-${integration.category === 'industry' ? 'accent' : integration.category === 'public' ? '[var(--bio-green)]' : '[var(--neural-violet)]'}/20 to-${integration.category === 'industry' ? 'accent' : integration.category === 'public' ? '[var(--bio-green)]' : '[var(--neural-violet)]'}/10 border border-current/30 ${getCategoryColor(integration.category)}`}>
                              {integration.icon}
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-base">{integration.name}</CardTitle>
                              <CardDescription className="text-xs mt-1">
                                {integration.description}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge 
                            variant={isActive ? 'default' : 'outline'} 
                            className="text-xs gap-1"
                          >
                            {getCategoryIcon(integration.category)}
                            {integration.category}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-2">Key Features</p>
                          <div className="flex flex-wrap gap-1.5">
                            {integration.features.map((feature) => (
                              <Badge key={feature} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        <div className="flex gap-2">
                          <Button
                            onClick={() => toggleIntegration(integration.id)}
                            className="flex-1"
                            variant={isActive ? 'outline' : 'default'}
                            size="sm"
                          >
                            {isActive ? (
                              <>
                                <CheckCircle size={16} className="mr-2" />
                                Active
                              </>
                            ) : (
                              <>
                                <Rocket size={16} className="mr-2" />
                                Activate
                              </>
                            )}
                          </Button>
                          
                          {isActive && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => exportData(integration.name)}
                              >
                                <Download size={16} />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toast.info('Sharing options coming soon')}
                              >
                                <Share size={16} />
                              </Button>
                            </>
                          )}
                        </div>

                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="space-y-3 pt-3 border-t border-border"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">API Status</span>
                              <Badge variant="outline" className="text-xs gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--bio-green)] animate-pulse" />
                                Connected
                              </Badge>
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Quantum Jobs Today</span>
                                <span className="font-semibold">{Math.floor(Math.random() * 500) + 100}</span>
                              </div>
                              <Progress value={Math.random() * 100} className="h-1" />
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-[var(--neural-violet)]/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Key size={20} className="text-accent" />
            API Configuration
          </CardTitle>
          <CardDescription className="text-xs">
            Configure API keys and authentication for enterprise integrations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ibm-key" className="text-xs">IBM Quantum API Key</Label>
              <div className="flex gap-2">
                <Input
                  id="ibm-key"
                  type="password"
                  placeholder="Enter IBM Quantum API key"
                  className="text-xs"
                />
                <Button size="sm" variant="outline">
                  <Lock size={16} />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="azure-key" className="text-xs">Azure Quantum Key</Label>
              <div className="flex gap-2">
                <Input
                  id="azure-key"
                  type="password"
                  placeholder="Enter Azure Quantum key"
                  className="text-xs"
                />
                <Button size="sm" variant="outline">
                  <Lock size={16} />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="custom-endpoint" className="text-xs">Custom Endpoint</Label>
              <Input
                id="custom-endpoint"
                type="url"
                placeholder="https://api.custom-quantum.com"
                className="text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="auth-method" className="text-xs">Authentication Method</Label>
              <Select defaultValue="bearer">
                <SelectTrigger className="text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bearer">Bearer Token</SelectItem>
                  <SelectItem value="oauth">OAuth 2.0</SelectItem>
                  <SelectItem value="apikey">API Key</SelectItem>
                  <SelectItem value="cert">Certificate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1" onClick={() => toast.success('Configuration saved')}>
              <CheckCircle size={16} className="mr-2" />
              Save Configuration
            </Button>
            <Button variant="outline" onClick={() => toast.info('Testing connection...')}>
              Test Connection
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
