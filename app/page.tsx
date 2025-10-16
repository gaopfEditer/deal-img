'use client'

import { useState } from 'react'
import ImageEditor from '@/components/ImageEditor'
import Toolbar from '@/components/Toolbar'
import PropertiesPanel from '@/components/PropertiesPanel'
import LayerPanel from '@/components/LayerPanel'

export default function Home() {
  const [selectedTool, setSelectedTool] = useState('select')
  const [selectedElement, setSelectedElement] = useState(null)
  const [elements, setElements] = useState([])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 顶部工具栏 */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <h1 className="text-xl font-bold text-gray-800">DealImg 图片编辑器</h1>
      </div>

      <div className="flex-1 flex">
        {/* 左侧工具栏 */}
        <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
          <Toolbar 
            selectedTool={selectedTool} 
            onToolSelect={setSelectedTool}
          />
        </div>

        {/* 中间画布区域 */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-4">
            <ImageEditor
              selectedTool={selectedTool}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
              elements={elements}
              onElementsChange={setElements}
            />
          </div>
        </div>

        {/* 右侧属性面板 */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">属性</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            <PropertiesPanel 
              selectedElement={selectedElement}
              onElementUpdate={(updatedElement) => {
                setElements(prev => 
                  prev.map(el => el.id === updatedElement.id ? updatedElement : el)
                )
              }}
            />
          </div>
        </div>

        {/* 右侧图层面板 */}
        <div className="w-64 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">图层</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            <LayerPanel 
              elements={elements}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
              onElementsChange={setElements}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
