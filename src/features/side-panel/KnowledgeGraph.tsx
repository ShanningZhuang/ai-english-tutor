import React from 'react'
import { Badge } from '@/components/ui/badge'

interface KnowledgeNode {
  id: string
  label: string
  type: 'main' | 'concept' | 'vocabulary'
  connections: string[]
}

const knowledgeNodes: KnowledgeNode[] = [
  {
    id: 'technology',
    label: 'Technology',
    type: 'main',
    connections: ['communication', 'automation', 'medical', 'inequality']
  },
  {
    id: 'communication',
    label: 'Communication',
    type: 'concept',
    connections: ['technology', 'connectivity']
  },
  {
    id: 'automation',
    label: 'Automation',
    type: 'concept',
    connections: ['technology', 'job-markets']
  },
  {
    id: 'medical',
    label: 'Medical Advances',
    type: 'concept',
    connections: ['technology', 'innovation']
  },
  {
    id: 'inequality',
    label: 'Digital Divide',
    type: 'concept',
    connections: ['technology', 'access']
  },
  {
    id: 'duality',
    label: 'Duality',
    type: 'vocabulary',
    connections: ['technology']
  },
  {
    id: 'revolutionize',
    label: 'Revolutionize',
    type: 'vocabulary',
    connections: ['communication']
  },
  {
    id: 'innovation',
    label: 'Innovation',
    type: 'vocabulary',
    connections: ['medical']
  },
  {
    id: 'connectivity',
    label: 'Connectivity',
    type: 'vocabulary',
    connections: ['communication', 'anxiety']
  },
  {
    id: 'anxiety',
    label: 'Anxiety',
    type: 'concept',
    connections: ['connectivity']
  },
  {
    id: 'job-markets',
    label: 'Job Markets',
    type: 'concept',
    connections: ['automation']
  },
  {
    id: 'access',
    label: 'Access',
    type: 'concept',
    connections: ['inequality']
  }
]

export default function KnowledgeGraph() {
  const getNodeColor = (type: string) => {
    switch (type) {
      case 'main':
        return 'bg-primary text-primary-foreground'
      case 'concept':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'vocabulary':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const mainNode = knowledgeNodes.find(node => node.type === 'main')
  const conceptNodes = knowledgeNodes.filter(node => node.type === 'concept')
  const vocabularyNodes = knowledgeNodes.filter(node => node.type === 'vocabulary')

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">知识图谱</h3>
        <Badge variant="outline" className="text-xs">
          概念关系图
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6">
          {/* Main Topic */}
          {mainNode && (
            <div className="text-center">
              <Badge className={`${getNodeColor(mainNode.type)} px-4 py-2 text-lg font-bold`}>
                {mainNode.label}
              </Badge>
            </div>
          )}

          {/* Concepts */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">核心概念</h4>
            <div className="grid grid-cols-1 gap-2">
              {conceptNodes.map((node) => (
                <div key={node.id} className="flex justify-center">
                  <Badge className={getNodeColor(node.type)}>
                    {node.label}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Vocabulary */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">重点词汇</h4>
            <div className="flex flex-wrap gap-2">
              {vocabularyNodes.map((node) => (
                <Badge
                  key={node.id}
                  className={getNodeColor(node.type)}
                >
                  {node.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Conceptual Connections */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="text-sm font-medium mb-2">概念关系</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>• Technology → Communication, Medical, Automation</div>
              <div>• Communication → Connectivity → Anxiety</div>
              <div>• Automation → Job Market Threats</div>
              <div>• Access Gap → Digital Divide</div>
            </div>
          </div>

          {/* Interactive Learning Suggestions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">学习建议</h4>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• 重点理解 "duality" 的含义和用法</li>
              <li>• 分析科技的正面和负面影响</li>
              <li>• 思考数字鸿沟的社会意义</li>
              <li>• 练习使用关键词造句</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}