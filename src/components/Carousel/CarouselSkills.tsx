import React, { useRef, useEffect, useState } from 'react'
import { AiOutlineDotNet } from 'react-icons/ai'
import { FaFigma } from 'react-icons/fa'
import { SiUnity } from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  TsIcon,
  NodeIcon,
  ReactIcon,
  TailwindIcon,
  ShopifyIcon,
  N8nIcon,
  ViteIcon,
  MySQLiteIcon,
} from './IconsTecnologies/Icons'

const additionalIcons = [
  { label: 'C#', Icon: TbBrandCSharp },
  { label: '.NET', Icon: AiOutlineDotNet },
  { label: 'Unity', Icon: SiUnity },
  { label: 'Figma', Icon: FaFigma },
]

const hoverScale = 1.2

function canEnlargeIcon(icon: DOMRect, viewport: DOMRect) {
  const extraWidth = (icon.width * (hoverScale - 1)) / 2
  const extraHeight = (icon.height * (hoverScale - 1)) / 2

  return (
    icon.left - extraWidth >= viewport.left + 1 &&
    icon.right + extraWidth <= viewport.right - 1 &&
    icon.top - extraHeight >= viewport.top + 1 &&
    icon.bottom + extraHeight <= viewport.bottom - 1
  )
}

const icons = (isDarkMode: boolean) => [
  <HtmlIcon isDarkMode={isDarkMode} />,
  <CssIcon isDarkMode={isDarkMode} />,
  <JsIcon isDarkMode={isDarkMode} />,
  <TsIcon isDarkMode={isDarkMode} />,
  <NodeIcon isDarkMode={isDarkMode} />,
  <ReactIcon isDarkMode={isDarkMode} />,
  <TailwindIcon isDarkMode={isDarkMode} />,
  <ShopifyIcon isDarkMode={isDarkMode} />,
  <N8nIcon isDarkMode={isDarkMode} />,
  <ViteIcon isDarkMode={isDarkMode} />,
  <MySQLiteIcon isDarkMode={isDarkMode} />,
  ...additionalIcons.map(({ label, Icon }) => (
    <div
      key={label}
      className={`flex min-w-0 flex-col items-center gap-2 text-center text-xs
        ${isDarkMode ? 'text-white' : 'text-black'}`}
    >
      <Icon aria-hidden="true" className="h-10 w-10 sm:h-12 sm:w-12" />
      <span>{label}</span>
    </div>
  )),
]

function CarouselSkills({ selectedProject, isDarkMode }: { selectedProject: boolean, isDarkMode: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollStart, setScrollStart] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const skillIcons = icons(isDarkMode)
  const repeatedIcons = [...skillIcons, ...skillIcons]

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let frameId: number
    const speed = 0.5

    const step = () => {
      if (!isPaused && !isDragging) {
        container.scrollLeft += speed
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0
        }
      }
      frameId = requestAnimationFrame(step)
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [isPaused, isDragging])

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setHoveredIndex(null)
    setIsDragging(true)
    setStartX(e.clientX)
    if (containerRef.current) setScrollStart(containerRef.current.scrollLeft)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return
    const walk = startX - e.clientX
    containerRef.current.scrollLeft = scrollStart + walk
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleMouseLeave = () => {
    setIsPaused(false)
    setIsDragging(false)
    setHoveredIndex(null)
  }

  const handleIconEnter = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const viewport = containerRef.current?.getBoundingClientRect()
    const icon = e.currentTarget.firstElementChild?.getBoundingClientRect()
    if (isDragging || !viewport || !icon) return

    setHoveredIndex(canEnlargeIcon(icon, viewport) ? index : null)
  }

  return (
    <div
      className={`col-start-2 row-start-1 row-span-1 flex min-w-0 select-none items-center
        justify-center rounded-xl border-2 border-black p-6 transition-all duration-300 ease-in-out
        ${isDarkMode ? 'bg-[#1F2C34]' : 'bg-[#F3F3F3]'}
        ${selectedProject ? 'col-span-1' : 'col-span-2'}`}
    >
      <div className="relative flex w-full min-w-0 items-center">
        <div
          ref={containerRef}
          className="flex w-full min-w-0 items-center gap-4 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {repeatedIcons.map((icon, index) => (
            <div
              key={index}
              className="flex w-20 flex-none items-center justify-center px-3 py-3 sm:w-25 md:w-32 lg:w-36"
              onMouseEnter={(event) => handleIconEnter(event, index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="flex min-w-0 max-w-full flex-col items-center justify-center transition-transform duration-150 ease-out [&_svg]:max-w-full"
                style={{ transform: hoveredIndex === index ? `scale(${hoverScale})` : undefined }}
              >
                {icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CarouselSkills