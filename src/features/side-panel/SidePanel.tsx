import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import AITutorChat from '../ai-tutor/AITutorChat'
import NotesEditor from './NotesEditor'
import KnowledgeGraph from './KnowledgeGraph'
import { MessageSquare, BookOpen, Network } from 'lucide-react'

export default function SidePanel() {
  const [activeTab, setActiveTab] = useState('chat')

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* AI Chat Section - Always Visible */}
      <div className="flex-shrink-0">
        <AITutorChat />
      </div>

      {/* Tabbed Content Section */}
      <Card className="flex-1 flex flex-col">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="px-3 pt-3">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="notes" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                笔记
              </TabsTrigger>
              <TabsTrigger value="knowledge" className="flex items-center gap-2">
                <Network className="w-4 h-4" />
                知识图谱
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 p-3">
            <TabsContent value="notes" className="h-full mt-0">
              <NotesEditor />
            </TabsContent>

            <TabsContent value="knowledge" className="h-full mt-0">
              <KnowledgeGraph />
            </TabsContent>
          </div>
        </Tabs>
      </Card>
    </div>
  )
}