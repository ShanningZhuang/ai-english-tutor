import React, { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Save, Download } from 'lucide-react'

export default function NotesEditor() {
  const [notes, setNotes] = useState(
    localStorage.getItem('lesson-notes') || '# 我的学习笔记\n\n## 重点词汇\n- \n\n## 主要观点\n- \n\n## 个人思考\n- '
  )

  const handleSave = () => {
    localStorage.setItem('lesson-notes', notes)
    // Show a brief success message (you could add a toast here)
    console.log('笔记已保存')
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([notes], { type: 'text/markdown' })
    element.href = URL.createObjectURL(file)
    element.download = `english-lesson-notes-${new Date().toISOString().split('T')[0]}.md`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">学习笔记</h3>
        <div className="flex gap-2">
          <Button onClick={handleSave} size="sm" variant="outline">
            <Save className="w-4 h-4 mr-1" />
            保存
          </Button>
          <Button onClick={handleDownload} size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            下载
          </Button>
        </div>
      </div>

      <Textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="在这里记录你的学习笔记..."
        className="flex-1 min-h-[300px] resize-none font-mono text-sm leading-relaxed"
      />

      <div className="text-xs text-muted-foreground">
        支持 Markdown 格式。笔记会自动保存到本地存储。
      </div>
    </div>
  )
}