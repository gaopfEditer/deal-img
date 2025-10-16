'use client'

import { 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Trash2, 
  Copy,
  Square,
  Circle,
  Type,
  Minus,
  Image as ImageIcon
} from 'lucide-react'

interface Element {
  id: string
  type: 'text' | 'rect' | 'circle' | 'line' | 'image'
  x: number
  y: number
  width?: number
  height?: number
  radius?: number
  text?: string
  fontSize?: number
  fontFamily?: string
  fill?: string
  stroke?: string
  strokeWidth?: number
  points?: number[]
  imageUrl?: string
  rotation?: number
  scaleX?: number
  scaleY?: number
  visible?: boolean
  locked?: boolean
}

interface LayerPanelProps {
  elements: Element[]
  selectedElement: Element | null
  onElementSelect: (element: Element | null) => void
  onElementsChange: (elements: Element[]) => void
}

export default function LayerPanel({ 
  elements, 
  selectedElement, 
  onElementSelect, 
  onElementsChange 
}: LayerPanelProps) {
  
  const getElementIcon = (type: string) => {
    switch (type) {
      case 'text': return <Type className="w-4 h-4" />
      case 'rect': return <Square className="w-4 h-4" />
      case 'circle': return <Circle className="w-4 h-4" />
      case 'line': return <Minus className="w-4 h-4" />
      case 'image': return <ImageIcon className="w-4 h-4" />
      default: return <Square className="w-4 h-4" />
    }
  }

  const getElementName = (element: Element) => {
    switch (element.type) {
      case 'text': return element.text || '文本'
      case 'rect': return '矩形'
      case 'circle': return '圆形'
      case 'line': return '线条'
      case 'image': return '图片'
      default: return '元素'
    }
  }

  const toggleVisibility = (elementId: string) => {
    onElementsChange(
      elements.map(el => 
        el.id === elementId 
          ? { ...el, visible: !el.visible }
          : el
      )
    )
  }

  const toggleLock = (elementId: string) => {
    onElementsChange(
      elements.map(el => 
        el.id === elementId 
          ? { ...el, locked: !el.locked }
          : el
      )
    )
  }

  const deleteElement = (elementId: string) => {
    onElementsChange(elements.filter(el => el.id !== elementId))
    if (selectedElement?.id === elementId) {
      onElementSelect(null)
    }
  }

  const duplicateElement = (element: Element) => {
    const newElement = {
      ...element,
      id: Date.now().toString(),
      x: element.x + 20,
      y: element.y + 20
    }
    onElementsChange([...elements, newElement])
  }

  const moveElementUp = (elementId: string) => {
    const elementIndex = elements.findIndex(el => el.id === elementId)
    if (elementIndex < elements.length - 1) {
      const newElements = [...elements]
      const [element] = newElements.splice(elementIndex, 1)
      newElements.splice(elementIndex + 1, 0, element)
      onElementsChange(newElements)
    }
  }

  const moveElementDown = (elementId: string) => {
    const elementIndex = elements.findIndex(el => el.id === elementId)
    if (elementIndex > 0) {
      const newElements = [...elements]
      const [element] = newElements.splice(elementIndex, 1)
      newElements.splice(elementIndex - 1, 0, element)
      onElementsChange(newElements)
    }
  }

  if (elements.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <div className="mb-4">
          <Square className="w-12 h-12 mx-auto text-gray-300" />
        </div>
        <p>暂无图层</p>
        <p className="text-sm">添加元素后，它们将显示在这里</p>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="space-y-2">
        {elements.slice().reverse().map((element, index) => {
          const isSelected = selectedElement?.id === element.id
          const isVisible = element.visible !== false
          const isLocked = element.locked === true
          
          return (
            <div
              key={element.id}
              className={`group layer-item ${
                isSelected ? 'selected' : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              {/* 元素图标和名称 */}
              <div 
                className="flex items-center space-x-2 flex-1 min-w-0 cursor-pointer"
                onClick={() => onElementSelect(element)}
              >
                <div className={`${isVisible ? 'text-gray-700' : 'text-gray-400'}`}>
                  {getElementIcon(element.type)}
                </div>
                <span className={`text-sm truncate ${
                  isVisible ? 'text-gray-800' : 'text-gray-400'
                }`}>
                  {getElementName(element)}
                </span>
              </div>

              {/* 操作按钮 */}
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* 可见性切换 */}
                <button
                  onClick={() => toggleVisibility(element.id)}
                  className="p-1 rounded hover:bg-gray-200 transition-colors"
                  title={isVisible ? '隐藏' : '显示'}
                >
                  {isVisible ? (
                    <Eye className="w-4 h-4 text-gray-600" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  )}
                </button>

                {/* 锁定切换 */}
                <button
                  onClick={() => toggleLock(element.id)}
                  className="p-1 rounded hover:bg-gray-200 transition-colors"
                  title={isLocked ? '解锁' : '锁定'}
                >
                  {isLocked ? (
                    <Lock className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Unlock className="w-4 h-4 text-gray-400" />
                  )}
                </button>

                {/* 复制 */}
                <button
                  onClick={() => duplicateElement(element)}
                  className="p-1 rounded hover:bg-gray-200 transition-colors"
                  title="复制"
                >
                  <Copy className="w-4 h-4 text-gray-600" />
                </button>

                {/* 删除 */}
                <button
                  onClick={() => deleteElement(element.id)}
                  className="p-1 rounded hover:bg-red-100 transition-colors"
                  title="删除"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* 图层操作 */}
      {selectedElement && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-700">图层操作</h3>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => moveElementUp(selectedElement.id)}
                className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                上移
              </button>
              <button
                onClick={() => moveElementDown(selectedElement.id)}
                className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                下移
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
