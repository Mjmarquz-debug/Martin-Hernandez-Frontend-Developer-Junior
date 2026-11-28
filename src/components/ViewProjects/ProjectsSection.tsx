// COMPONENTE DE PROYECTOS
// MUESTRA PROYECTOS CON IMAGEN, DESCRIPCIÓN, TECNOLOGÍAS Y BOTONES
// SE AJUSTA SEGÚN EL ANCHO DE LA PANTALLA Y SI ESTÁ EXPANDIDO
import { FaReact, FaFigma, FaDesktop, FaRobot, FaUnity } from 'react-icons/fa'
import { FaFlutter, FaDartLang } from 'react-icons/fa6'
import { TbBrandCSharp } from 'react-icons/tb'
import { AiOutlineDotNet } from 'react-icons/ai'
import {
  SiTypescript, SiTailwindcss, SiN8N, SiGooglegemini, SiJavascript, SiHtml5,
  SiCss3, SiPython, SiShopify, SiTwilio, SiVite,
} from 'react-icons/si'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import photoPortfolio from '../../assets/photo/foto_portafolio.png'
import photon8n from '../../assets/photo/n8n-asistente.png'
import photosweetlema from '../../assets/photo/sweetslema.png'

function ProjectsSection({
  selectedProject,
  toggleProjects,
  isDarkMode,
}: {
  selectedProject: boolean
  toggleProjects: () => void
  isDarkMode: boolean
}) {
  const { t, i18n } = useTranslation()

  const titleClass = 'bg-[#FFCC0B] rounded-full border-2 border-black py-1 px-3 whitespace-nowrap w-fit items-center justify-center flex'
  const buttonClassExpanded = 'text-black bg-[#FF8600] rounded-full border-2 border-black px-3 py-1 text-[15px] cursor-pointer hover:scale-105 transition-transform duration-100'
  const buttonClassCollapsed = 'text-black bg-[#FFCC0B] rounded-full border-2 border-black px-2 py-0.5 text-[15px] cursor-pointer hover:scale-105 transition-transform duration-100'

  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const language = i18n.resolvedLanguage ?? i18n.language ?? 'es'
  const labels = language.toLowerCase().startsWith('en')
    ? {
        workflow: 'View workflow on GitHub',
        ai: 'AI',
        comingSoon: 'Coming soon',
        inDevelopment: 'In development',
        sweetLemaDescription:
          'I built and launched the Shopify store from an HTML, CSS, and JavaScript prototype in collaboration with a designer. I adapted the site for mobile devices and different browsers to help the client reach more U.S. states and continue selling internationally.',
        reponAppDescription:
          'I wrote all the code for this financial application for entrepreneurs in Venezuela. It recalculates prices based on the exchange rate, estimates profit or loss, and suggests prices that cover the replacement cost.',
        reponScanDescription:
          'This mobile app connects to ReponApp and organizes inventory, invoices, and after-sales records to help prepare filings with SENIAT. Its Dart code for Flutter was generated with AI, and I can read the code.',
        automationDescription:
          'I built workflows with n8n, Gemini, and Twilio to receive and reply to messages, with the option to connect Google Calendar for appointment scheduling.',
        portfolioDescription:
          'I designed the interface in Figma and built the site with React, TypeScript, Vite, and Tailwind CSS. I added the language switcher and light and dark modes.',
        inventoryDescription: 'I developed this inventory management application with C# and .NET.',
        inventoryApiDescription:
          'I developed the inventory REST API in .NET 10 with JWT authentication, OpenAPI documentation, and Serilog logging.',
        gameDescription:
          'I program this cooperative stealth game in Unity and C#. I work on gameplay, animations, technical setup, the multiplayer lobby, menus, and the stamina and gadget HUD.',
        expand: 'Show more projects',
        collapse: 'Show fewer projects',
      }
    : {
        workflow: 'Ver flujo en GitHub',
        ai: 'IA',
        comingSoon: 'Próximo lanzamiento',
        inDevelopment: 'En desarrollo',
        sweetLemaDescription:
          'Construí y publiqué la tienda en Shopify a partir de un prototipo en HTML, CSS y JavaScript, en colaboración con una diseñadora. Adapté el sitio a móviles y distintos navegadores para que el cliente pudiera llegar a más estados de EE. UU. y seguir vendiendo fuera del país.',
        reponAppDescription:
          'Escribí todo el código de esta aplicación financiera para emprendedores en Venezuela. Recalcula precios según la tasa de cambio, estima ganancias o pérdidas y sugiere precios de venta que cubran el costo de reposición.',
        reponScanDescription:
          'Esta app móvil se conecta a ReponApp. Centraliza inventario, facturas y posventa, y organiza la información para preparar declaraciones ante el SENIAT. El código Dart para Flutter se generó con IA y sé leerlo.',
        automationDescription:
          'Construí flujos con n8n, Gemini y Twilio para recibir y responder mensajes, con opción de integrar Google Calendar para agendar citas.',
        portfolioDescription:
          'Diseñé la interfaz en Figma e implementé el sitio con React, TypeScript, Vite y Tailwind CSS. Añadí el selector de idioma y los modos claro y oscuro.',
        inventoryDescription: 'Desarrollé esta aplicación de gestión de inventario con C# y .NET.',
        inventoryApiDescription:
          'Desarrollé la API REST de inventario en .NET 10 con autenticación JWT, documentación OpenAPI y registro de eventos con Serilog.',
        gameDescription:
          'Programo este juego de sigilo cooperativo en Unity y C#. Me encargo de la jugabilidad, las animaciones, la configuración técnica, el lobby multijugador, los menús y el HUD de estamina y gadgets.',
        expand: 'Ver más proyectos',
        collapse: 'Ver menos proyectos',
      }

  const technologyDetails = {
    react: { name: 'React', Icon: FaReact },
    typescript: { name: 'TypeScript', Icon: SiTypescript },
    tailwindcss: { name: 'Tailwind CSS', Icon: SiTailwindcss },
    figma: { name: 'Figma', Icon: FaFigma },
    vite: { name: 'Vite', Icon: SiVite },
    n8n: { name: 'n8n', Icon: SiN8N },
    gemini: { name: 'Gemini', Icon: SiGooglegemini },
    twilio: { name: 'Twilio', Icon: SiTwilio },
    javascript: { name: 'JavaScript', Icon: SiJavascript },
    html: { name: 'HTML5', Icon: SiHtml5 },
    css: { name: 'CSS3', Icon: SiCss3 },
    python: { name: 'Python', Icon: SiPython },
    shopify: { name: 'Shopify', Icon: SiShopify },
    dotnet: { name: '.NET', Icon: AiOutlineDotNet },
    csharp: { name: 'C#', Icon: TbBrandCSharp },
    flutter: { name: 'Flutter', Icon: FaFlutter },
    dart: { name: 'Dart', Icon: FaDartLang },
    ai: { name: labels.ai, Icon: FaRobot },
    pc: { name: 'PC', Icon: FaDesktop },
    unity: { name: 'Unity', Icon: FaUnity },
  }

  type PortfolioProject = {
    id: string
    name: string
    description: string
    status?: string
    image?: string
    technologies: (keyof typeof technologyDetails)[]
    code?: string
    demo?: string
    demoLabel?: string
    page?: string
    codeLabel?: string
  }

  const projects: PortfolioProject[] = [
    {
      id: 'sweet-lema',
      name: t('sweetlema.name'),
      description: labels.sweetLemaDescription,
      image: photosweetlema,
      technologies: ['javascript', 'html', 'css', 'python', 'shopify'],
      page: 'https://sweetslema.com/',
    },
    {
      id: 'app-movil',
      name: 'ReponScan',
      description: labels.reponScanDescription,
      status: labels.comingSoon,
      technologies: ['flutter', 'dart', 'ai'],
    },
    {
      id: 'app-escritorio',
      name: 'ReponApp',
      description: labels.reponAppDescription,
      status: labels.comingSoon,
      technologies: ['pc'],
    },
    {
      id: 'n8n',
      name: t('automation.name'),
      description: labels.automationDescription,
      image: photon8n,
      technologies: ['n8n', 'gemini', 'twilio'],
      code: 'https://github.com/Mjmarquz-debug/n8n-FlowChart-Chats',
      codeLabel: labels.workflow,
    },
    {
      id: 'portfolio',
      name: t('portfolio.name'),
      description: labels.portfolioDescription,
      image: photoPortfolio,
      technologies: ['react', 'typescript', 'tailwindcss', 'figma', 'vite'],
      code: 'https://github.com/Mjmarquz-debug/Martin-Hernandez-Frontend-Developer-Junior',
    },
    {
      id: 'inventory-app',
      name: 'InventoryApp',
      description: labels.inventoryDescription,
      technologies: ['csharp', 'dotnet'],
      code: 'https://github.com/Mjmarquz-debug/InventoryApp',
    },
    {
      id: 'inventory-microservice',
      name: 'InventoryMicroService',
      description: labels.inventoryApiDescription,
      technologies: ['csharp', 'dotnet'],
      code: 'https://github.com/Mjmarquz-debug/InventoryMicroService',
    },
    {
      id: 'shadow-heist',
      name: 'Shadow Heist',
      description: labels.gameDescription,
      status: labels.inDevelopment,
      technologies: ['unity', 'csharp'],
    },
  ]

  const projectsToShow = selectedProject
    ? projects.length
    : windowWidth > 1500
      ? 2
      : 1

  return (
    <div
      style={{ fontFamily: '"Red Hat Display", sans-serif', fontWeight: 900 }}
      className={`col-span-1 overflow-visible row-span-3 rounded-xl z-40 p-4 flex border-2 border-black relative flex-col text-[15px]
        ${isDarkMode ? 'bg-[#1F2C34] text-white' : 'bg-[#F3F3F3] text-black'}
        ${selectedProject ? 'col-start-3 col-span-2 row-start-1 row-span-3' : 'col-start-4 col-span-1 row-span-3'}
        transition-all duration-100`}
    >
      <div className={`${titleClass}  gap-5 mb-5 self-center text-black`}>{t('projects')}</div>

      <div className="w-full flex flex-col xl:h-full xl:overflow-hidden">
        <div className={`grid w-full grid-cols-1 xl:overflow-y-auto gap-x-5 gap-y-5 no-scrollbar ${selectedProject ? 'xl:grid-cols-2' : ''}`}>
          {projects.slice(0, projectsToShow).map((project) => (
            <div
              key={project.id}
              className={`w-full p-2 rounded-lg border-2 border-black ${isDarkMode ? 'bg-[#1F2C34]' : 'bg-white'}`}
            >
              <div className="flex gap-1 mb-2" aria-hidden="true">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>

              {project.image && (
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full aspect-video object-cover rounded"
                />
              )}

              <div className='flex w-full flex-col items-center gap-3 text-center'>
                <div className='flex flex-col items-center gap-1.5 pt-2'>
                  <h3 className='text-[15px]'>{project.name}</h3>
                  {project.status && (
                    <span className='rounded-full border border-black bg-[#FFCC0B] px-2.5 py-1 text-xs leading-none text-black'>
                      {project.status}
                    </span>
                  )}
                </div>
                <p className='px-2 text-sm font-semibold leading-relaxed'>{project.description}</p>

                <ul className='flex w-full flex-wrap justify-center gap-2'>
                  {project.technologies.map((tech) => {
                    const { name, Icon } = technologyDetails[tech]
                    return (
                      <li
                        key={tech}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-bold leading-none
                          ${isDarkMode ? 'border-[#D973DE]/50 bg-[#1F2C34] text-white' : 'border-black bg-[#F3F3F3] text-black'}`}
                      >
                        <Icon aria-hidden="true" size={14} className={`shrink-0 ${isDarkMode ? 'text-[#D973DE]' : 'text-black'}`} />
                        {name}
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className='flex justify-center mt-2 gap-2'>
                {project.code && (
                  <button type='button' onClick={() => window.open(project.code, '_blank')} className={selectedProject ? buttonClassExpanded : buttonClassCollapsed}>
                    {project.codeLabel || t('viewCode')}
                  </button>
                )}
                {project.demo && (
                  <button type='button' onClick={() => window.open(project.demo, '_blank')} className={selectedProject ? buttonClassExpanded : buttonClassCollapsed}>
                    {project.demoLabel || t('viewDemo')}
                  </button>
                )}
                {project.page && (
                  <button type='button' onClick={() => window.open(project.page, '_blank')} className={selectedProject ? buttonClassExpanded : buttonClassCollapsed}>
                    {t('viewPage')}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleProjects}
          aria-expanded={selectedProject}
          aria-label={selectedProject ? labels.collapse : undefined}
          className={`absolute -bottom-4 -right-5 flex h-8 cursor-pointer items-center
            justify-center rounded-full border-2 border-black leading-none text-black
            transition-colors duration-300 cursor-pointer ${selectedProject
              ? 'w-8 bg-[#FF1A00] text-xl'
              : 'w-max -rotate-[15deg] whitespace-nowrap bg-[#FFCC0B] px-3 text-[15px]'
            }`}
        >
          {selectedProject ? '×' : labels.expand}
        </button>
      </div>
    </div>
  )
}

export default ProjectsSection
