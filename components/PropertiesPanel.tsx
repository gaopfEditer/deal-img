'use client'

import { useState, useEffect } from 'react'
import { 
  Palette, 
  Type, 
  Square, 
  Circle, 
  Minus,
  Image as ImageIcon,
  RotateCw,
  Move,
  Trash2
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
}

interface PropertiesPanelProps {
  selectedElement: Element | null
  onElementUpdate: (element: Element) => void
}

export default function PropertiesPanel({ selectedElement, onElementUpdate }: PropertiesPanelProps) {
  const [localElement, setLocalElement] = useState<Element | null>(null)

  useEffect(() => {
    setLocalElement(selectedElement)
  }, [selectedElement])

  if (!localElement) {
    return (
      <div className="p-4 text-center text-gray-500">
        <div className="mb-4">
          <Square className="w-12 h-12 mx-auto text-gray-300" />
        </div>
        <p>选择一个元素来编辑其属性</p>
      </div>
    )
  }

  const handlePropertyChange = (property: string, value: any) => {
    const updatedElement = { ...localElement, [property]: value }
    setLocalElement(updatedElement)
    onElementUpdate(updatedElement)
  }

  const getElementIcon = (type: string) => {
    switch (type) {
      case 'text': return <Type className="w-5 h-5" />
      case 'rect': return <Square className="w-5 h-5" />
      case 'circle': return <Circle className="w-5 h-5" />
      case 'line': return <Minus className="w-5 h-5" />
      case 'image': return <ImageIcon className="w-5 h-5" />
      default: return <Square className="w-5 h-5" />
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* 元素信息 */}
      <div className="panel-section">
        <div className="flex items-center space-x-2 mb-3">
          {getElementIcon(localElement.type)}
          <h3 className="font-medium text-gray-800 capitalize">
            {localElement.type === 'rect' ? '矩形' : 
             localElement.type === 'circle' ? '圆形' :
             localElement.type === 'line' ? '线条' :
             localElement.type === 'text' ? '文本' :
             localElement.type === 'image' ? '图片' : '元素'}
          </h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <label className="block text-gray-600 mb-1">X</label>
            <input
              type="number"
              value={Math.round(localElement.x)}
              onChange={(e) => handlePropertyChange('x', parseFloat(e.target.value) || 0)}
              className="property-input"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1">Y</label>
            <input
              type="number"
              value={Math.round(localElement.y)}
              onChange={(e) => handlePropertyChange('y', parseFloat(e.target.value) || 0)}
              className="property-input"
            />
          </div>
        </div>
      </div>

      {/* 文本属性 */}
      {localElement.type === 'text' && (
        <div className="panel-section">
          <h3 className="font-medium text-gray-800 mb-3">文本属性</h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-gray-600 mb-1">文本内容</label>
              <textarea
                value={localElement.text || ''}
                onChange={(e) => handlePropertyChange('text', e.target.value)}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm resize-none"
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-600 mb-1">字体大小</label>
                <input
                  type="number"
                  value={localElement.fontSize || 16}
                  onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value) || 16)}
                  className="property-input"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">字体</label>
                <select
                  value={localElement.fontFamily || 'Arial'}
                  onChange={(e) => handlePropertyChange('fontFamily', e.target.value)}
                  className="property-input"
                >
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                  <option value="Verdana">Verdana</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 尺寸属性 */}
      {(localElement.type === 'rect' || localElement.type === 'image') && (
        <div className="panel-section">
          <h3 className="font-medium text-gray-800 mb-3">尺寸</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-600 mb-1">宽度</label>
              <input
                type="number"
                value={Math.round(localElement.width || 0)}
                onChange={(e) => handlePropertyChange('width', parseFloat(e.target.value) || 0)}
                className="property-input"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">高度</label>
              <input
                type="number"
                value={Math.round(localElement.height || 0)}
                onChange={(e) => handlePropertyChange('height', parseFloat(e.target.value) || 0)}
                className="property-input"
              />
            </div>
          </div>
        </div>
      )}

      {/* 圆形半径 */}
      {localElement.type === 'circle' && (
        <div className="panel-section">
          <h3 className="font-medium text-gray-800 mb-3">尺寸</h3>
          
          <div>
            <label className="block text-gray-600 mb-1">半径</label>
            <input
              type="number"
              value={Math.round(localElement.radius || 0)}
              onChange={(e) => handlePropertyChange('radius', parseFloat(e.target.value) || 0)}
              className="property-input"
            />
          </div>
        </div>
      )}

      {/* 颜色属性 */}
      <div className="panel-section">
        <h3 className="font-medium text-gray-800 mb-3">颜色</h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-gray-600 mb-1">填充色</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={localElement.fill || '#000000'}
                onChange={(e) => handlePropertyChange('fill', e.target.value)}
                className="color-input"
              />
              <input
                type="text"
                value={localElement.fill || '#000000'}
                onChange={(e) => handlePropertyChange('fill', e.target.value)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-gray-600 mb-1">描边色</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={localElement.stroke || '#000000'}
                onChange={(e) => handlePropertyChange('stroke', e.target.value)}
                className="color-input"
              />
              <input
                type="text"
                value={localElement.stroke || '#000000'}
                onChange={(e) => handlePropertyChange('stroke', e.target.value)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-gray-600 mb-1">描边宽度</label>
            <input
              type="number"
              value={localElement.strokeWidth || 0}
              onChange={(e) => handlePropertyChange('strokeWidth', parseFloat(e.target.value) || 0)}
              className="property-input"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* 变换属性 */}
      <div className="panel-section">
        <h3 className="font-medium text-gray-800 mb-3">变换</h3>
        
        <div>
          <label className="block text-gray-600 mb-1">旋转角度</label>
          <input
            type="number"
            value={Math.round((localElement.rotation || 0) * 180 / Math.PI)}
            onChange={(e) => handlePropertyChange('rotation', (parseFloat(e.target.value) || 0) * Math.PI / 180)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
            min="0"
            max="360"
          />
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="panel-section">
        <h3 className="font-medium text-gray-800 mb-3">操作</h3>
        
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
            <Trash2 className="w-4 h-4" />
            <span>删除元素</span>
          </button>
        </div>
      </div>
    </div>
  )
}
