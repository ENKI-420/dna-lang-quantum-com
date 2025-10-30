import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { syntaxDefinitions, getSyntaxByCategory } from '@/data/syntax'
import { DNASyntaxHighlighter } from './DNASyntaxHighlighter'
import { MagnifyingGlass, Copy } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function SyntaxReference() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredDefinitions = searchQuery
    ? syntaxDefinitions.filter(
        def =>
          def.keyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
          def.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : syntaxDefinitions

  const copyExample = (example: string) => {
    navigator.clipboard.writeText(example)
    toast.success('Example copied to clipboard')
  }

  const categories = [
    { id: 'all', label: 'All', color: 'default' },
    { id: 'structure', label: 'Structure', color: 'accent' },
    { id: 'sense', label: 'SENSE', color: 'default' },
    { id: 'act', label: 'ACT', color: 'default' },
    { id: 'evolve', label: 'EVOLVE', color: 'default' },
    { id: 'operator', label: 'Operators', color: 'secondary' }
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>DNA-Lang Syntax Reference</CardTitle>
          <CardDescription>
            Complete specification of keywords, structures, and patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <MagnifyingGlass
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search keywords or descriptions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          {categories.map(cat => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredDefinitions.map((def, idx) => (
              <Card key={idx} className="border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg font-mono text-accent">
                        {def.keyword}
                      </CardTitle>
                      <Badge variant="outline" className="mt-2">
                        {def.category}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyExample(def.example)}
                    >
                      <Copy size={16} />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{def.description}</p>
                  <div>
                    <div className="text-xs text-muted-foreground mb-2 font-semibold">
                      Syntax:
                    </div>
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono block">
                      {def.syntax}
                    </code>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-2 font-semibold">
                      Example:
                    </div>
                    <div className="bg-card/50 p-3 rounded border border-border/50">
                      <DNASyntaxHighlighter code={def.example} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {categories.slice(1).map(cat => (
          <TabsContent key={cat.id} value={cat.id} className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {getSyntaxByCategory(cat.id).map((def, idx) => (
                <Card key={idx} className="border-border/50">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg font-mono text-accent">
                          {def.keyword}
                        </CardTitle>
                        <Badge variant="outline" className="mt-2">
                          {def.category}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyExample(def.example)}
                      >
                        <Copy size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{def.description}</p>
                    <div>
                      <div className="text-xs text-muted-foreground mb-2 font-semibold">
                        Syntax:
                      </div>
                      <code className="text-sm bg-muted px-2 py-1 rounded font-mono block">
                        {def.syntax}
                      </code>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-2 font-semibold">
                        Example:
                      </div>
                      <div className="bg-card/50 p-3 rounded border border-border/50">
                        <DNASyntaxHighlighter code={def.example} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {searchQuery && filteredDefinitions.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No syntax definitions found for "{searchQuery}"
          </CardContent>
        </Card>
      )}
    </div>
  )
}
