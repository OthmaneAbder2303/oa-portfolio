import { Brain, Layers, Cloud, Wrench, Sparkles, Database } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useRef, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import aivenLogo from '@/assets/logos/tech/aiven.png'
import chromadbLogo from '@/assets/logos/tech/chromadb.png'
import fabricLogo from '@/assets/logos/tech/fabric.png'

const SkillLogo = ({ name, src, invertOnDark = false }: { name: string; src: string; invertOnDark?: boolean }) => {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-lg font-bold text-primary" aria-hidden="true">
        {name.charAt(0)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={48}
      height={48}
      className={`mb-3 h-12 w-12 object-contain ${invertOnDark ? 'dark:invert' : ''}`}
      onError={() => setFailed(true)}
    />
  )
}

const Skills = () => {
  const { t } = useLanguage()
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([])
  const reduceMotion = useReducedMotion()

  const skillCategories = useMemo(() => [
    {
      title: t('skills.category.dataScience.title'),
      icon: Brain,
      description: t('skills.category.dataScience.description'),
      skills: [
        { name: 'Python',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Scikit-learn', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
        { name: 'Pandas',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
        { name: 'NumPy',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
        { name: 'Matplotlib',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg' },
        { name: 'Seaborn',      logo: 'https://seaborn.pydata.org/_static/logo-wide-lightbg.svg' },
        { name: 'Jupyter',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg' },
        { name: 'Anaconda',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/anaconda/anaconda-original.svg' },
        { name: 'Kaggle',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kaggle/kaggle-original.svg' },
        { name: 'Colab',        logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg' },
      ],
    },
    {
      title: t('skills.category.bigData.title'),
      icon: Database,
      description: t('skills.category.bigData.description'),
      skills: [
        { name: 'Databricks', logo: 'https://cdn.simpleicons.org/databricks/FF3621' },
        { name: 'Apache Spark', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg' },
        { name: 'Hadoop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hadoop/hadoop-original.svg' },
        { name: 'Microsoft Fabric', logo: fabricLogo },
        { name: 'Airflow', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/de/AirflowLogo.png' },
        { name: 'Aiven', logo: aivenLogo },
      ],
    },
    {
      title: t('skills.category.deepLearning.title'),
      icon: Sparkles,
      description: t('skills.category.deepLearning.description'),
      skills: [
        { name: 'TensorFlow',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
        { name: 'Keras',            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
        { name: 'PyTorch',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
        { name: 'OpenCV',           logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg' },
        { name: 'Hugging Face',     logo: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg' },
        { name: 'Weights & Biases', logo: 'https://cdn.simpleicons.org/weightsandbiases/FFBE00' },
        { name: 'LangChain', logo: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4' },
        { name: 'ChromaDB',  logo: chromadbLogo },
        { name: 'Gemini',    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg' },
        { name: 'Llama',     logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png' },
        { name: 'MLflow',    logo: 'https://mlflow.org/img/mlflow-black.svg' },
      ],
    },
    {
      title: t('skills.category.fullStack.title'),
      icon: Layers,
      description: t('skills.category.fullStack.description'),
      skills: [
        { name: 'Java',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
        { name: 'Spring Boot',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
        { name: 'Flask',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg' },
        { name: 'Django',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
        { name: 'MySQL',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'PostgreSQL',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
        { name: 'FastAPI',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
        { name: 'TypeScript',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'React',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'Angular',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg' },
        { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Express.js',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', invertOnDark: true },
      ],
    },
    {
      title: t('skills.category.devopsCloud.title'),
      icon: Cloud,
      description: t('skills.category.devopsCloud.description'),
      skills: [
        { name: 'Linux',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
        { name: 'Git',            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', invertOnDark: true },
        { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg' },
        { name: 'Vercel',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
        { name: 'Render',         logo: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/render.svg' },
        { name: 'Firebase',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg' },
        { name: 'Microsoft Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg' },
        { name: 'Docker',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
      ],
    },
    {
      title: t('skills.category.tools.title'),
      icon: Wrench,
      description: t('skills.category.tools.description'),
      skills: [
        { name: 'VS Code',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
        { name: 'PyCharm',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pycharm/pycharm-original.svg' },
        { name: 'IntelliJ',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg' },
        { name: 'Postman',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
        { name: 'Jira',           logo: 'https://cdn.worldvectorlogo.com/logos/jira-1.svg' },
        { name: 'Notion',         logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png' },
        { name: 'Microsoft Excel', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Microsoft_Excel_2013-2019_logo.svg' },
        { name: 'Overleaf/LaTeX', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/latex/latex-original.svg' },
      ],
    },
  ], [t])

  const duplicatedCategories = useMemo(
    () =>
      skillCategories.map((category) => ({
        ...category,
        skills: [...category.skills, ...category.skills, ...category.skills],
      })),
    [skillCategories]
  )

  useEffect(() => {
    scrollRefs.current = scrollRefs.current.slice(0, duplicatedCategories.length)
    if (reduceMotion) return

    const intervals: ReturnType<typeof setInterval>[] = []

    duplicatedCategories.forEach((category, index) => {
      const container = scrollRefs.current[index]
      if (!container) return

      const oneCopy = container.scrollWidth / 3
      container.scrollLeft = oneCopy

      const interval = setInterval(() => {
        if (container.scrollLeft >= oneCopy * 2) {
          container.scrollLeft = oneCopy
        } else {
          container.scrollLeft += 1
        }
      }, 30)

      intervals.push(interval)
    })

    return () => intervals.forEach(clearInterval)
  }, [duplicatedCategories, reduceMotion])

  return (
    <section id="skills" className="section-padding bg-surface-muted">
      <div className="container-responsive">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              {t('skills.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              {t('skills.subtitle')}
            </p>
          </div>

          {/* Carousels */}
          <div className="space-y-12 mb-16">
            {duplicatedCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-6">

                {/* Category header */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Scrolling row */}
                <div className="relative">
                  <div
                    ref={(el) => { scrollRefs.current[categoryIndex] = el }}
                    dir="ltr"
                    className="flex gap-6 overflow-x-auto py-6 px-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={`${categoryIndex}-${skillIndex}`}
                        className="flex-shrink-0 w-28 sm:w-32 aspect-square
                          bg-card
                          border border-border
                          rounded-xl transition-all duration-300
                          flex flex-col items-center justify-center p-4
                          hover:border-primary hover:-translate-y-1
                          hover:shadow-lg"
                      >
                        <SkillLogo name={skill.name} src={skill.logo} invertOnDark={'invertOnDark' in skill ? skill.invertOnDark : false} />
                        <span className="font-medium text-sm text-center text-card-foreground leading-tight">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Skills
