'use client'

import { 
  MousePointer2, 
  Type, 
  Square, 
  Circle, 
  Minus, 
  Image as ImageIcon,
  Download,
  Upload,
  Undo,
  Redo
} from 'lucide-react'

interface ToolbarProps {
  selectedTool: string
  onToolSelect: (tool: string) => void
}

const tools = [
  { id: 'select', name: '选择', icon: MousePointer2 },
  { id: 'text', name: '文本', icon: Type },
  { id: 'rect', name: '矩形', icon: Square },
  { id: 'circle', name: '圆形', icon: Circle },
  { id: 'line', name: '线条', icon: Minus },
  { id: 'image', name: '图片', icon: ImageIcon },
]

  const actions = [
    { id: 'upload', name: '上传', icon: Upload },
    { id: 'download', name: '下载', icon: Download },
    { id: 'undo', name: '撤销', icon: Undo },
    { id: 'redo', name: '重做', icon: Redo },
  ]

  const handleAction = (actionId: string) => {
    switch (actionId) {
      case 'download':
        // 触发导出功能
        const event = new CustomEvent('export-canvas')
        window.dispatchEvent(event)
        break
      case 'upload':
        // 触发上传功能
        const uploadEvent = new CustomEvent('upload-background')
        window.dispatchEvent(uploadEvent)
        break
      default:
        console.log(`${actionId} 被点击`)
    }
  }

export default function Toolbar({ selectedTool, onToolSelect }: ToolbarProps) {
  return (
    <div className="flex flex-col space-y-4">
      {/* 工具按钮 */}
      <div className="space-y-2">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          工具
        </h3>
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <button
              key={tool.id}
              onClick={() => onToolSelect(tool.id)}
              className={`toolbar-button ${
                selectedTool === tool.id ? 'active' : ''
              }`}
              title={tool.name}
            >
              <Icon size={20} />
            </button>
          )
        })}
      </div>

      {/* 分隔线 */}
      <div className="border-t border-gray-200"></div>

      {/* 操作按钮 */}
      <div className="space-y-2">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          操作
        </h3>
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.id}
              className="toolbar-button"
              title={action.name}
              onClick={() => handleAction(action.id)}
            >
              <Icon size={20} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
