'use client'

import { useRef, useEffect, useState } from 'react'
import { Stage, Layer, Image as KonvaImage, Text, Rect, Circle, Line } from 'react-konva'
import useImage from 'use-image'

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

interface ImageEditorProps {
  selectedTool: string
  selectedElement: Element | null
  onElementSelect: (element: Element | null) => void
  elements: Element[]
  onElementsChange: (elements: Element[]) => void
}

export default function ImageEditor({
  selectedTool,
  selectedElement,
  onElementSelect,
  elements,
  onElementsChange
}: ImageEditorProps) {
  const stageRef = useRef<any>(null)
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 })
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawingElement, setDrawingElement] = useState<Element | null>(null)
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)
  const [backgroundImageObj, setBackgroundImageObj] = useState<HTMLImageElement | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  // 确保组件在客户端挂载
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // 处理画布大小调整
  useEffect(() => {
    const updateSize = () => {
      const container = stageRef.current?.container()
      if (container) {
        const rect = container.getBoundingClientRect()
        setStageSize({
          width: Math.max(800, rect.width - 40),
          height: Math.max(600, rect.height - 40)
        })
      }
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // 处理导出功能
  useEffect(() => {
    const handleExport = () => {
      if (stageRef.current) {
        const dataURL = stageRef.current.toDataURL({
          mimeType: 'image/png',
          quality: 1,
          pixelRatio: 2
        })
        
        // 创建下载链接
        const link = document.createElement('a')
        link.download = `dealimg-${Date.now()}.png`
        link.href = dataURL
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      }
    }

    const handleUploadBackground = () => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = (e: any) => {
        const file = e.target.files[0]
        if (file) {
          const url = URL.createObjectURL(file)
          setBackgroundImage(url)
          
          // 创建图片对象
          const img = new Image()
          img.onload = () => {
            setBackgroundImageObj(img)
          }
          img.src = url
        }
      }
      input.click()
    }

    window.addEventListener('export-canvas', handleExport)
    window.addEventListener('upload-background', handleUploadBackground)

    return () => {
      window.removeEventListener('export-canvas', handleExport)
      window.removeEventListener('upload-background', handleUploadBackground)
    }
  }, [])

  // 处理鼠标按下事件
  const handleMouseDown = (e: any) => {
    const pos = e.target.getStage().getPointerPosition()
    
    if (selectedTool === 'select') {
      // 选择模式 - 检查是否点击了元素
      const clickedElement = elements.find(el => {
        if (el.type === 'text') {
          return pos.x >= el.x && pos.x <= el.x + (el.width || 100) &&
                 pos.y >= el.y && pos.y <= el.y + (el.height || 30)
        }
        return false
      })
      
      onElementSelect(clickedElement || null)
      return
    }

    // 创建新元素
    const newElement: Element = {
      id: Date.now().toString(),
      type: selectedTool as Element['type'],
      x: pos.x,
      y: pos.y,
      ...getDefaultElementProps(selectedTool)
    }

    if (selectedTool === 'text') {
      newElement.text = '双击编辑文本'
      newElement.width = 100
      newElement.height = 30
    } else if (selectedTool === 'line') {
      newElement.points = [0, 0]
      setIsDrawing(true)
      setDrawingElement(newElement)
    } else if (selectedTool === 'image') {
      // 触发图片上传
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = (e: any) => {
        const file = e.target.files[0]
        if (file) {
          const url = URL.createObjectURL(file)
          newElement.imageUrl = url
          newElement.width = 200
          newElement.height = 200
          onElementsChange([...elements, newElement])
        }
      }
      input.click()
      return
    }

    if (selectedTool !== 'line') {
      onElementsChange([...elements, newElement])
      onElementSelect(newElement)
    }
  }

  // 处理鼠标移动事件
  const handleMouseMove = (e: any) => {
    if (!isDrawing || !drawingElement || selectedTool !== 'line') return

    const pos = e.target.getStage().getPointerPosition()
    const updatedElement = {
      ...drawingElement,
      points: [0, 0, pos.x - drawingElement.x, pos.y - drawingElement.y]
    }
    setDrawingElement(updatedElement)
  }

  // 处理鼠标抬起事件
  const handleMouseUp = () => {
    if (isDrawing && drawingElement) {
      onElementsChange([...elements, drawingElement])
      onElementSelect(drawingElement)
      setIsDrawing(false)
      setDrawingElement(null)
    }
  }

  // 处理元素拖拽
  const handleDragEnd = (e: any, element: Element) => {
    const newElement = {
      ...element,
      x: e.target.x(),
      y: e.target.y()
    }
    onElementsChange(elements.map(el => el.id === element.id ? newElement : el))
  }

  // 处理元素变换
  const handleTransformEnd = (e: any, element: Element) => {
    const node = e.target
    const newElement = {
      ...element,
      x: node.x(),
      y: node.y(),
      width: node.width() * node.scaleX(),
      height: node.height() * node.scaleY(),
      rotation: node.rotation(),
      scaleX: 1,
      scaleY: 1
    }
    onElementsChange(elements.map(el => el.id === element.id ? newElement : el))
  }

  // 渲染元素
  const renderElement = (element: Element) => {
    const isSelected = selectedElement?.id === element.id
    const commonProps = {
      key: element.id,
      x: element.x,
      y: element.y,
      draggable: selectedTool === 'select',
      onClick: () => onElementSelect(element),
      onDragEnd: (e: any) => handleDragEnd(e, element),
      onTransformEnd: (e: any) => handleTransformEnd(e, element),
      fill: element.fill,
      stroke: element.stroke,
      strokeWidth: element.strokeWidth
    }

    switch (element.type) {
      case 'text':
        return (
          <Text
            {...commonProps}
            text={element.text}
            fontSize={element.fontSize}
            fontFamily={element.fontFamily}
            width={element.width}
            height={element.height}
          />
        )
      case 'rect':
        return (
          <Rect
            {...commonProps}
            width={element.width}
            height={element.height}
          />
        )
      case 'circle':
        return (
          <Circle
            {...commonProps}
            radius={element.radius}
          />
        )
      case 'line':
        return (
          <Line
            {...commonProps}
            points={element.points}
            stroke={element.stroke}
            strokeWidth={element.strokeWidth}
          />
        )
      case 'image':
        return <ImageElement {...commonProps} element={element} />
      default:
        return null
    }
  }

  // 如果组件还没有挂载，显示加载状态
  if (!isMounted) {
    return (
      <div className="canvas-container w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载画布中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="canvas-container w-full h-full flex items-center justify-center">
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="border border-gray-300 bg-white"
      >
        <Layer>
          {/* 背景图片 */}
          {backgroundImageObj && (
            <KonvaImage
              image={backgroundImageObj}
              x={0}
              y={0}
              width={stageSize.width}
              height={stageSize.height}
              listening={false}
            />
          )}
          
          {/* 背景网格（当没有背景图片时显示） */}
          {!backgroundImageObj && (
            <Rect
              x={0}
              y={0}
              width={stageSize.width}
              height={stageSize.height}
              fill="#f8f9fa"
              listening={false}
            />
          )}
          
          {/* 渲染所有元素 */}
          {elements.map(renderElement)}
          
          {/* 正在绘制的元素 */}
          {drawingElement && (
            <Line
              points={drawingElement.points}
              stroke={drawingElement.stroke}
              strokeWidth={drawingElement.strokeWidth}
              listening={false}
            />
          )}
        </Layer>
      </Stage>
    </div>
  )
}

// 图片元素组件
function ImageElement({ element, ...props }: { element: Element } & any) {
  const [image] = useImage(element.imageUrl || '')
  
  if (!image) return null
  
  return (
    <KonvaImage
      {...props}
      image={image}
      width={element.width}
      height={element.height}
    />
  )
}

// 获取默认元素属性
function getDefaultElementProps(tool: string) {
  switch (tool) {
    case 'text':
      return {
        fontSize: 16,
        fontFamily: 'Arial',
        fill: '#000000'
      }
    case 'rect':
      return {
        width: 100,
        height: 60,
        fill: '#3b82f6',
        stroke: '#1d4ed8',
        strokeWidth: 2
      }
    case 'circle':
      return {
        radius: 50,
        fill: '#10b981',
        stroke: '#059669',
        strokeWidth: 2
      }
    case 'line':
      return {
        stroke: '#ef4444',
        strokeWidth: 3
      }
    default:
      return {}
  }
}

