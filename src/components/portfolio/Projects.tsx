import { Github, Calendar, Award, Code, Eye, ExternalLink, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useLanguage } from '@/contexts/LanguageContext'
import { useState } from 'react'
import type { CSSProperties } from 'react'

import smartrouteDiagram from '@/assets/projects/info_itin.jpg'
import hackathonDiagram from '@/assets/projects/lm9dem-platform.png'
import ebankingDiagram from '@/assets/projects/client-chatbot.jpg'
import chatbotDiagram from '@/assets/projects/chatfood-business.png'
import lisDiagram from '@/assets/projects/medfile.jpg'
import puzzleDiagram from '@/assets/projects/puzzle-game.png'
import logClassificationDiagram from '@/assets/projects/log_class-docker.png'
import airflowDiagram from '@/assets/projects/airflow-etl.png'
import coderBuddyDiagram from '@/assets/projects/coder-buddy-agent-flow.svg'
import vieAssociativePreview from '@/assets/projects/vie-associative-preview.png'
import eilcoLogo from '@/assets/logos/universities/eilco.png'
import ensaLogo from '@/assets/logos/universities/ensa.png'
import um6pLogo from '@/assets/logos/universities/um6p.png'
import um6p1337Logo from '@/assets/logos/universities/um6p&1337.png'

type InstitutionKey = 'eilco' | 'ensa' | 'um6p' | 'personal'
type ProjectBrandStyle = CSSProperties & {
  '--project-brand': string
  '--project-accent': string
  '--project-border': string
  '--project-background': string
  '--project-on-brand': string
}

const getProjectOnBrandColor = (color: string) => {
  const hex = color.replace('#', '').slice(0, 6)
  const channels = [0, 2, 4].map((offset) => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return luminance > 0.179 ? '#111827' : '#ffffff'
}

const getProjectBrandStyle = (colors: {
  primary: string
  accent: string
  border: string
  background: string
}): ProjectBrandStyle => ({
  '--project-brand': colors.primary,
  '--project-accent': colors.accent,
  '--project-border': colors.border,
  '--project-background': colors.background,
  '--project-on-brand': getProjectOnBrandColor(colors.primary)
})

const institutionLogos: Record<InstitutionKey, { src: string; name: string }[]> = {
  eilco: [{ src: eilcoLogo, name: 'EILCO' }],
  ensa: [{ src: ensaLogo, name: 'ENSA Marrakech' }],
  um6p: [
    { src: um6pLogo, name: 'UM6P' },
    { src: um6p1337Logo, name: '1337' }
  ],
  personal: []
}

const InstitutionMark = ({
  institutionKey,
  institution,
  large = false
}: {
  institutionKey: InstitutionKey
  institution: string
  large?: boolean
}) => (
  <div className="flex min-w-0 items-center gap-2">
    {institutionLogos[institutionKey].length > 0 && (
      <span className="inline-flex shrink-0 items-center gap-1" aria-hidden="true">
        {institutionLogos[institutionKey].map((logo) => (
          <img
            key={logo.name}
            src={logo.src}
            alt=""
            width={large ? 32 : 24}
            height={large ? 32 : 24}
            loading="lazy"
            className={`${large ? 'h-8 w-8' : 'h-6 w-6'} rounded-sm bg-white object-contain`}
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        ))}
      </span>
    )}
    <span className="min-w-0 break-words">{institution}</span>
  </div>
)

const Projects = () => {
  const { t } = useLanguage()
  const [imageLoaded, setImageLoaded] = useState<{[key: number]: boolean}>({})
  const [imageError, setImageError] = useState<{[key: number]: boolean}>({})
  
  const projects = [
    {
      id: 1,
      title: t('projects.coderbuddy.title'),
      description: t('projects.coderbuddy.description'),
      period: t('projects.coderbuddy.period'),
      institution: t('projects.personal'),
      institutionKey: 'personal' as const,
      technologies: ['LangGraph', 'Groq', 'Python', 'Multi-Agent', 'Pydantic', 'LangChain', 'Generative AI'],
      category: t('projects.category.aiNlp'),
      featured: true,
      githubUrl: 'https://github.com/OthmaneAbder2303/agentic-ai_coder-buddy',
      imageSrc: coderBuddyDiagram,
      imageFit: 'contain' as const,
      theme: 'coder-buddy',
      brandColors: {
        primary: '#F55036',
        background: 'linear-gradient(135deg, rgba(245, 80, 54, 0.05) 0%, rgba(245, 80, 54, 0.02) 100%)',
        accent: 'rgba(245, 80, 54, 0.1)',
        border: 'rgba(245, 80, 54, 0.2)'
      },
      achievements: [
        'Designed a three-agent LangGraph pipeline (Planner, Architect, Coder) that turns a natural language prompt into a complete project, file by file.',
        'Used structured outputs with Pydantic models (Plan, TaskPlan) to pass reliable data between agents.',
        'Built a tool-using ReAct coder agent with sandboxed file tools (read, write, list) restricted to a project root.',
        'Added error handling and a retry mechanism for Groq JSON formatting errors, and tuned the coder prompt to prevent them.'
      ]
    },
    {
      id: 2,
      title: t('projects.airflow.title'),
      description: t('projects.airflow.description'),
      period: t('projects.airflow.period'),
      institution: t('projects.personal'),
      institutionKey: 'personal' as const,
      technologies: ['Apache Airflow', 'Python', 'PostgreSQL', 'Docker', 'Grafana', 'Astro CLI', 'Open-Meteo API', 'ETL', 'Pytest'],
      category: t('projects.category.dataEngineering'),
      featured: true,
      githubUrl: 'https://github.com/OthmaneAbder2303/MLOPS-Production-Toolkit/tree/main/airflow-etl-pipeline',
      imageSrc: airflowDiagram,
      theme: 'airflow-etl',
      brandColors: {
        primary: '#017CEE',
        background: 'linear-gradient(135deg, rgba(1, 124, 238, 0.05) 0%, rgba(1, 124, 238, 0.02) 100%)',
        accent: 'rgba(1, 124, 238, 0.1)',
        border: 'rgba(1, 124, 238, 0.2)'
      },
      achievements: [
        'Built an automated ETL pipeline with Apache Airflow 3 (TaskFlow API) that extracts live weather data from the Open-Meteo API, transforms it and loads it into PostgreSQL.',
        'Configured Airflow Connections and Hooks (HttpHook, PostgresHook) to keep credentials and endpoints out of the DAG code.',
        'Scheduled recurring runs every 5 minutes with retry handling, building a continuously growing time-series dataset.',
        'Containerized the stack with Docker (Astro Runtime, PostgreSQL 17, Grafana) and added pytest DAG integrity tests.'
      ]
    },
    {
      id: 3,
      title: t('projects.vieasso.title'),
      description: t('projects.vieasso.description'),
      period: t('projects.vieasso.period'),
      institution: 'EILCO',
      institutionKey: 'eilco' as const,
      technologies: ['PHP 8', 'MySQL', 'PHP MVC', 'JavaScript', 'PHPUnit', 'PHPMailer'],
      category: t('projects.category.web'),
      featured: true,
      githubUrl: 'https://github.com/YoussefSelk/Projet-Vie-Associative',
      liveUrl: 'https://vieassociative.eilco-ulco.fr/',
      imageSrc: vieAssociativePreview,
      imageFit: 'cover' as const,
      theme: 'vie-associative',
      brandColors: {
        primary: '#0789C8',
        background: 'linear-gradient(135deg, rgba(7, 137, 200, 0.05) 0%, rgba(7, 137, 200, 0.02) 100%)',
        accent: 'rgba(7, 137, 200, 0.1)',
        border: 'rgba(7, 137, 200, 0.2)'
      },
      achievements: [
        t('projects.vieasso.achievement1'),
        t('projects.vieasso.achievement2'),
        t('projects.vieasso.achievement3'),
        t('projects.vieasso.achievement4')
      ]
    },
    {
      id: 4,
      title: t('projects.smartroute'),
      description: t('projects.smartroute.description'),
      period: t('projects.smartroute.period'),
      institution: 'ENSA Marrakech',
      institutionKey: 'ensa' as const,
      technologies: ['Spring Boot', 'Angular', 'Python', 'Machine Learning', 'Graph Algorithms', 'XgBoost', 'Random Forest', 'Weather API', 'Flask', 'PostgreSQL'],
      category: t('projects.category.webMl'),
      featured: true,
      githubUrl: 'https://github.com/OthmaneAbder2303/SmartRoute',
      imageSrc: smartrouteDiagram,
      theme: 'smart-route',
      brandColors: {
        primary: '#FF8000',
        background: 'linear-gradient(135deg, rgba(255, 128, 0, 0.05) 0%, rgba(255, 128, 0, 0.02) 100%)',
        accent: 'rgba(255, 128, 0, 0.1)',
        border: 'rgba(255, 128, 0, 0.2)'
      },
      achievements: [
        'Implemented intelligent route optimization using machine learning algorithms',
        'Integrated real-time weather data for enhanced route planning',
        'Built full-stack application with modern tech stack',
        'Achieved 30% improvement in route efficiency'
      ]
    },
    {
      id: 5,
      title: t('projects.hackathon'),
      description: t('projects.hackathon.description'),
      period: t('projects.hackathon.period'),
      institution: 'UM6P - 1337',
      institutionKey: 'um6p' as const,
      technologies: ['AI Agents', 'NLP', 'Speech Recognition', 'Generative AI', 'Web Search', 'Google Gemini'],
      category: t('projects.category.aiNlp'),
      featured: true,
      achievement: t('projects.hackathon.rank'),
      githubUrl: 'https://github.com/zakariaayl/HackAi_ZHO_logs',
      imageSrc: hackathonDiagram,
      theme: 'ai-hackathon',
      brandColors: {
        primary: '#8F00FF',
        background: 'linear-gradient(135deg, rgba(143, 0, 255, 0.05) 0%, rgba(143, 0, 255, 0.02) 100%)',
        accent: 'rgba(143, 0, 255, 0.1)',
        border: 'rgba(143, 0, 255, 0.2)'
      },
      achievements: [
        'Secured 7th place out of 50+ teams in competitive hackathon',
        'Developed AI agents with advanced NLP capabilities',
        'Implemented speech recognition and generative AI features',
        'Collaborated effectively in high-pressure 48-hour sprint'
      ]
    },
    {
      id: 6,
      title: t('projects.banking.title'),
      description: t('projects.banking.description'),
      period: t('projects.banking.period'),
      institution: 'ENSA Marrakech',
      institutionKey: 'ensa' as const,
      technologies: ['JEE', 'Spring', 'Angular', 'REST API', 'PostgreSQL', 'Dialogflow'],
      category: t('projects.category.web'),
      featured: true,
      githubUrl: 'https://github.com/Elamghar/e-banking.git',
      imageSrc: ebankingDiagram,
      theme: 'banking-app',
      brandColors: {
        primary: '#3a41caff',
        background: 'linear-gradient(135deg, rgba(0, 51, 102, 0.05) 0%, rgba(128, 128, 128, 0.02) 100%)',
        accent: 'rgba(0, 51, 102, 0.1)',
        border: 'rgba(128, 128, 128, 0.2)'
      },
      achievements: [
        'Implemented customer and account management with CRUD operations',
        'Enabled viewing accounts and transaction history',
        'Developed secure financial transactions using JWT authentication',
        'Designed a modular architecture with RESTful services'
      ]
    },
    {
      id: 7,
      title: t('projects.log.title'),
      description: t('projects.log_classification.description'),
      period: t('projects.log.period'),
      institution: t('projects.personal'),
      institutionKey: 'personal' as const,
      technologies: ['Python', 'BERT', 'Groq LLM', 'FastAPI', 'Docker', 'NLP', 'Regex'],
      category: t('projects.category.aiNlp'),
      featured: true,
      githubUrl: 'https://github.com/OthmaneAbder2303/log_classification_system',
      imageSrc: logClassificationDiagram,
      theme: 'log-classification',
      brandColors: {
        primary: '#efcf1a',
        background: 'linear-gradient(135deg, rgba(239, 207, 26, 0.05) 0%, rgba(239, 207, 26, 0.02) 100%)',
        accent: 'rgba(239, 207, 26, 0.1)',
        border: 'rgba(239, 207, 26, 0.2)'
      },
      achievements: [
        'Engineered a 3-tier hybrid escalation pipeline (Regex, BERT, LLM) achieving 98% classification accuracy.',
        'Integrated Groq LPU™ for ultra-low latency inference using Llama 3 & DeepSeek models.',
        'Developed source-aware classification logic to adapt processing based on log origin.',
        'Containerized the entire ecosystem with Docker for seamless production-ready deployment.'
      ]
    },
    {
      id: 8,
      title: t('projects.chatbot'),
      description: t('projects.chatbot.description'),
      period: t('projects.chatbot.period'),
      institution: t('projects.personal'),
      institutionKey: 'personal' as const,
      technologies: ['Python', 'NLP', 'Dialogflow', 'FastAPI'],
      category: t('projects.category.aiChatbots'),
      featured: false,
      githubUrl: 'https://github.com/OthmaneAbder2303/chatbot_food_business',
      imageSrc: chatbotDiagram,
      theme: 'chatbot',
      brandColors: {
        primary: '#C44536',
        background: 'linear-gradient(135deg, rgba(196, 69, 54, 0.05) 0%, rgba(196, 69, 54, 0.02) 100%)',
        accent: 'rgba(196, 69, 54, 0.1)',
        border: 'rgba(196, 69, 54, 0.2)'
      },
      achievements: [
        'Built intelligent chatbot for food business automation',
        'Implemented natural language processing for order handling',
        'Integrated Dialogflow for conversational AI',
        'Deployed scalable FastAPI backend architecture'
      ]
    },
    {
      id: 9,
      title: t('projects.puzzle'),
      description: t('projects.puzzle.description'),
      period: t('projects.puzzle.period'),
      institution: 'ENSA Marrakech',
      institutionKey: 'ensa' as const,
      technologies: ['Computer Vision', 'OpenCV', 'Python', 'Image Processing', 'AI', 'Transformers'],
      category: t('projects.category.computerVision'),
      featured: false,
      githubUrl: 'https://github.com/NadaMaliki/puzzle-solver',
      imageSrc: puzzleDiagram,
      theme: 'computer-vision',
      brandColors: {
        primary: '#9c27b0',
        background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.05) 0%, rgba(156, 39, 176, 0.02) 100%)',
        accent: 'rgba(156, 39, 176, 0.1)',
        border: 'rgba(156, 39, 176, 0.2)'
      },
      achievements: [
        'Implemented advanced computer vision algorithms for puzzle solving',
        'Utilized OpenCV for sophisticated image processing',
        'Applied transformer models for pattern recognition',
        'Achieved high accuracy in automated puzzle assembly'
      ]
    },
    {
      id: 10,
      title: t('projects.lis'),
      description: t('projects.lis.description'),
      period: t('projects.lis.period'),
      institution: 'ENSA Marrakech',
      institutionKey: 'ensa' as const,
      technologies: ['Java', 'JavaFX', 'ESP32', 'Real-time Systems', 'MySQL'],
      category: t('projects.category.web'),
      featured: true,
      githubUrl: 'https://github.com/Elamghar/LIS',
      imageSrc: lisDiagram,
      theme: 'embedded',
      brandColors: {
        primary: '#2196f3',
        background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.05) 0%, rgba(33, 150, 243, 0.02) 100%)',
        accent: 'rgba(33, 150, 243, 0.1)',
        border: 'rgba(33, 150, 243, 0.2)'
      },
      achievements: [
        'Developed comprehensive laboratory information system',
        'Integrated ESP32 microcontrollers for IoT functionality',
        'Built real-time data processing and monitoring system',
        'Created intuitive JavaFX user interface'
      ]
    },
  ]

  const handleGithubClick = (url?: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleImageLoad = (projectId: number) => {
    setImageLoaded(prev => ({ ...prev, [projectId]: true }))
  }

  const handleImageError = (projectId: number) => {
    setImageError(prev => ({ ...prev, [projectId]: true }))
  }


  return (
    <section id="projects" className="section-padding bg-surface-muted">
      <div className="container-responsive">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              {t('projects.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-5 md:gap-7 mb-12">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="project-card project-brand-card p-6 hover-lift relative overflow-hidden group"
                style={{
                  ...getProjectBrandStyle(project.brandColors),
                  background: `${project.brandColors.background}, hsl(var(--card))`,
                  borderInlineStart: `4px solid ${project.brandColors.primary}`
                }}
              >
                <div className="relative z-10">
                  {/* Project Image Preview */}
                  {project.imageSrc && (
                    <div className="group/preview mb-6 aspect-video rounded-lg overflow-hidden relative bg-muted/40">
                      {!imageLoaded[project.id] && !imageError[project.id] && (
                        <div className="absolute inset-0 flex items-center justify-center bg-muted/40">
                          <div className="animate-pulse flex flex-col items-center gap-2">
                            <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{t('projects.loading')}</span>
                          </div>
                        </div>
                      )}
                      {imageError[project.id] ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-muted/40">
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <ImageIcon className="h-8 w-8" />
                            <span className="text-sm">{t('projects.preview')}</span>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={project.imageSrc}
                          alt={`${project.title} project preview`}
                          width={1200}
                          height={675}
                          ref={(image) => {
                            if (image?.complete && !imageLoaded[project.id] && !imageError[project.id]) {
                              if (image.naturalWidth > 0) handleImageLoad(project.id)
                              else handleImageError(project.id)
                            }
                          }}
                          className={`h-full w-full ${project.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'} transition-opacity duration-300 ${
                            imageLoaded[project.id] 
                              ? 'opacity-100'
                              : 'opacity-0'
                          }`}
                          onLoad={() => handleImageLoad(project.id)}
                          onError={() => handleImageError(project.id)}
                          loading="lazy"
                        />
                      )}
                      {'liveUrl' in project && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title}: ${t('projects.viewLiveDemo')}`}
                          className="absolute inset-0 z-10 flex items-end justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                        >
                          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-background/95 px-4 py-2 text-sm font-medium text-foreground opacity-0 shadow transition-opacity group-hover/preview:opacity-100 group-focus-within/preview:opacity-100">
                            {t('projects.viewLiveDemo')}
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Header */}
                  <div className="flex min-w-0 items-start gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-card-foreground mb-1">
                            {project.title}
                          </h3>
                          <div className="font-semibold text-sm text-card-foreground/80">
                            <InstitutionMark institutionKey={project.institutionKey} institution={project.institution} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-4 text-sm text-muted-foreground">
                    {project.period && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{project.period}</span>
                      </div>
                    )}
                  </div>

                  {'achievement' in project && project.achievement && (
                    <div className="project-brand-chip inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium mb-4">
                      <Award className="h-3.5 w-3.5" />
                      {project.achievement}
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="project-brand-chip inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium mb-4">
                    <span>{project.category}</span>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span key={tech} className="project-brand-chip inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-1 text-xs text-muted-foreground">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* See Details Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="project-brand-action w-full text-sm"
                      >
                        <Eye className="h-4 w-4 me-2" />
                        {t('projects.viewDetails')}
                      </Button>
                    </DialogTrigger>
                    
                    <DialogContent
                      className="project-brand-dialog w-full max-w-[90vw] sm:max-w-3xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6"
                      style={{
                        ...getProjectBrandStyle(project.brandColors)
                      }}
                    >
                      <DialogHeader>
                        <DialogTitle className="flex min-w-0 items-center gap-3 text-base sm:text-lg">
                          <Code className="w-6 h-6 sm:w-8 sm:h-8 project-brand-text" />
                          <span>{project.title}</span>
                        </DialogTitle>
                        <DialogDescription>{project.description}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="project-brand-text font-semibold">
                          <InstitutionMark institutionKey={project.institutionKey} institution={project.institution} large />
                        </div>
                        {project.imageSrc && !imageError[project.id] && (
                          <div className="rounded-lg overflow-hidden border" style={{ borderColor: project.brandColors.border }}>
                            <img
                              src={project.imageSrc}
                              alt={`${project.title} project preview`}
                              width={1200}
                              height={675}
                              loading="lazy"
                              className={`w-full max-h-96 ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                            />
                          </div>
                        )}

                        <div>
                          <h4 className="font-semibold mb-2">{t('projects.achievements')}</h4>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {project.achievements.map((achievement, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="project-brand-dot w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">{t('projects.techStack')}</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span key={tech} className="project-brand-chip inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2 pt-4">
                          {project.githubUrl && (
                            <Button onClick={() => handleGithubClick(project.githubUrl)} className="flex-1 project-brand-filled-action">
                              <Github className="h-4 w-4 me-2" />
                              {t('projects.viewCode')}
                            </Button>
                          )}
                          {'liveUrl' in project && project.liveUrl && (
                            <Button asChild className="flex-1 project-brand-filled-action">
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 me-2" />
                                {t('projects.viewLiveDemo')}
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-4 bg-gradient-card border rounded-lg p-6">
              <div>
                <h3 className="font-bold mb-2">{t('projects.cta.title')}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('projects.cta.description')}
                </p>
                <Button className="gradient-primary text-white" onClick={() => window.open('https://github.com/OthmaneAbder2303', '_blank', 'noopener,noreferrer')}>
                  <Github className="h-4 w-4 me-2" />
                  {t('projects.cta.button')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
