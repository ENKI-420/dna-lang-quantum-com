import { useState } from 'react'
import { Organism } from '@/types/dnalang'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { DNASyntaxHighlighter } from './DNASyntaxHighlighter'
import { CaretDown, CaretRight, Dna, Eye, Lightning, GitBranch, Copy } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface OrganismViewerProps {
  organism: Organism
}

export function OrganismViewer({ organism }: OrganismViewerProps) {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['dna']))

  const toggleSection = (section: string) => {
    setOpenSections(prev => {
      const next = new Set(prev)
      if (next.has(section)) {
        next.delete(section)
      } else {
        next.add(section)
      }
      return next
    })
  }

  const copyCode = () => {
    navigator.clipboard.writeText(organism.code)
    toast.success('Organism code copied to clipboard')
  }

  return (
    <div className="space-y-6">
      <Card className="border-accent/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Dna size={24} className="text-accent" weight="bold" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">{organism.name}</CardTitle>
                <CardDescription className="mt-1">{organism.description}</CardDescription>
              </div>
            </div>
            <Button onClick={copyCode} variant="outline" size="sm" className="gap-2">
              <Copy size={16} />
              Copy Code
            </Button>
          </div>
          <div className="flex gap-2 mt-4">
            <Badge variant="secondary">{organism.category}</Badge>
            {organism.dna.domain && <Badge variant="outline">{organism.dna.domain}</Badge>}
            {organism.dna.evolution_rate && (
              <Badge variant="outline" className="text-[var(--bio-green)] border-[var(--bio-green)]">
                {organism.dna.evolution_rate}
              </Badge>
            )}
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <Collapsible open={openSections.has('dna')} onOpenChange={() => toggleSection('dna')}>
            <CollapsibleTrigger className="flex items-center gap-2 w-full group">
              {openSections.has('dna') ? (
                <CaretDown size={20} className="text-muted-foreground" />
              ) : (
                <CaretRight size={20} className="text-muted-foreground" />
              )}
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                DNA Configuration
              </CardTitle>
              <Badge variant="outline" className="ml-auto">
                {Object.keys(organism.dna).length} parameters
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="space-y-2 bg-card/50 p-4 rounded-md border border-border/50">
                {Object.entries(organism.dna).map(([key, value]) => (
                  <div key={key} className="flex items-start gap-3">
                    <span className="text-accent font-mono text-sm font-semibold min-w-[180px]">
                      {key}:
                    </span>
                    <span className="text-foreground font-mono text-sm">
                      {typeof value === 'string' && value.startsWith('[')
                        ? value
                        : `"${value}"`}
                    </span>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardHeader>
      </Card>

      {organism.states && (
        <Card>
          <CardHeader>
            <Collapsible
              open={openSections.has('states')}
              onOpenChange={() => toggleSection('states')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 w-full group">
                {openSections.has('states') ? (
                  <CaretDown size={20} className="text-muted-foreground" />
                ) : (
                  <CaretRight size={20} className="text-muted-foreground" />
                )}
                <CardTitle className="text-lg group-hover:text-accent transition-colors">
                  STATES
                </CardTitle>
                <Badge variant="outline" className="ml-auto">
                  {Object.keys(organism.states).length} state machines
                </Badge>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4">
                <div className="space-y-3">
                  {Object.entries(organism.states).map(([stateName, values]) => (
                    <div key={stateName} className="bg-card/50 p-4 rounded-md border border-border/50">
                      <div className="text-accent font-mono text-sm font-semibold mb-2">
                        {stateName}:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {values.map(value => (
                          <Badge key={value} variant="secondary">
                            {value}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader>
          <Collapsible
            open={openSections.has('senses')}
            onOpenChange={() => toggleSection('senses')}
          >
            <CollapsibleTrigger className="flex items-center gap-2 w-full group">
              {openSections.has('senses') ? (
                <CaretDown size={20} className="text-muted-foreground" />
              ) : (
                <CaretRight size={20} className="text-muted-foreground" />
              )}
              <Eye size={20} className="text-accent" weight="duotone" />
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                SENSES
              </CardTitle>
              <Badge variant="outline" className="ml-auto">
                {organism.senses.length} functions
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="space-y-4">
                {organism.senses.map((sense, idx) => (
                  <div key={idx} className="bg-card/50 p-4 rounded-md border border-border/50">
                    <div className="font-mono text-sm mb-2">
                      <span className="text-accent font-semibold">SENSE</span>{' '}
                      <span className="text-foreground font-semibold">{sense.name}</span>
                      <span className="text-muted-foreground">({sense.params})</span>
                    </div>
                    <ScrollArea className="h-[200px]">
                      <DNASyntaxHighlighter code={sense.body} />
                    </ScrollArea>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <Collapsible open={openSections.has('acts')} onOpenChange={() => toggleSection('acts')}>
            <CollapsibleTrigger className="flex items-center gap-2 w-full group">
              {openSections.has('acts') ? (
                <CaretDown size={20} className="text-muted-foreground" />
              ) : (
                <CaretRight size={20} className="text-muted-foreground" />
              )}
              <Lightning size={20} className="text-[var(--neural-violet)]" weight="duotone" />
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                ACTS
              </CardTitle>
              <Badge variant="outline" className="ml-auto">
                {organism.acts.length} operations
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="space-y-4">
                {organism.acts.map((act, idx) => (
                  <div key={idx} className="bg-card/50 p-4 rounded-md border border-border/50">
                    <div className="font-mono text-sm mb-2">
                      <span className="text-[var(--neural-violet)] font-semibold">ACT</span>{' '}
                      <span className="text-foreground font-semibold">{act.name}</span>
                      <span className="text-muted-foreground">({act.params})</span>
                    </div>
                    <ScrollArea className="h-[200px]">
                      <DNASyntaxHighlighter code={act.body} />
                    </ScrollArea>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <Collapsible
            open={openSections.has('evolve')}
            onOpenChange={() => toggleSection('evolve')}
          >
            <CollapsibleTrigger className="flex items-center gap-2 w-full group">
              {openSections.has('evolve') ? (
                <CaretDown size={20} className="text-muted-foreground" />
              ) : (
                <CaretRight size={20} className="text-muted-foreground" />
              )}
              <GitBranch size={20} className="text-[var(--bio-green)]" weight="duotone" />
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                EVOLVE
              </CardTitle>
              <Badge variant="outline" className="ml-auto">
                {organism.evolve.length} policies
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="space-y-4">
                {organism.evolve.map((evolve, idx) => (
                  <div key={idx} className="bg-card/50 p-4 rounded-md border border-border/50">
                    <div className="font-mono text-sm mb-2">
                      <span className="text-[var(--bio-green)] font-semibold">EVOLVE</span>{' '}
                      <span className="text-foreground font-semibold">{evolve.name}</span>
                      <span className="text-muted-foreground">({evolve.params})</span>
                    </div>
                    <ScrollArea className="h-[200px]">
                      <DNASyntaxHighlighter code={evolve.body} />
                    </ScrollArea>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardHeader>
      </Card>

      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg">Complete Organism Code</CardTitle>
          <CardDescription>Full DNA-Lang specification</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] w-full rounded-md border border-border p-4 bg-card/50">
            <DNASyntaxHighlighter code={organism.code} />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
