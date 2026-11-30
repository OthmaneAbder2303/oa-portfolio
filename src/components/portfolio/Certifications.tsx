import { ExternalLink, Award, Calendar, Building } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/LanguageContext'
import DirText from '@/components/ui/DirText'

import stanfordLogo from '@/assets/logos/universities/stanford.avif'
import coloradoLogo from '@/assets/logos/universities/colorado.png'
import courserqaLogo from '@/assets/logos/platforms/coursera.png'
import datacampLogo from '@/assets/logos/platforms/datacamp.png'
import deepaiLogo from '@/assets/logos/platforms/deep-ai.png'
import geeksforgeeksLogo from '@/assets/logos/platforms/GeeksForGeeks.png'
import ibmLogo from '@/assets/logos/platforms/ibm.png'
import googledevLogo from '@/assets/logos/platforms/google-developers.png'
import oracleLogo from '@/assets/logos/companies/oracle.png'
import toeicLogo from '@/assets/logos/organizations/ets_toeic.png'
const CertificationLogo = ({
  src,
  alt,
  className,
  fallbackClassName,
}: {
  src: string
  alt: string
  className: string
  fallbackClassName: string
}) => {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <Award className={fallbackClassName} aria-hidden="true" />
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        console.error(`Failed to load certification logo: ${alt}`)
        setFailed(true)
      }}
    />
  )
}

const Certifications = () => {
  const { t } = useLanguage()

  const certifications = [
    {
      id: 1,
      title: t('certifications.mcp'),
      issuer: 'Anthropic Education',
      issuerLogo: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/anthropic.svg',
      date: 'Apr 8, 2026',
      credentialId: 'y6iw7ofpc77o',
      description: t('certifications.mcp.description'),
      skills: ['Model Context Protocol', 'MCP', 'LLM Integration'],
      credentialUrl: 'https://verify.skilljar.com/c/y6iw7ofpc77o',
      color: 'violet'
    },
    {
      id: 2,
      title: t('certifications.toeic'),
      issuer: 'ETS Global',
      issuerLogo: toeicLogo,
      date: 'Dec 2025',
      credentialId: '6219429222',
      description: t('certifications.toeic.description'),
      skills: ['English Language Assessment', 'Score Report'],
      credentialUrl: 'https://www.etsglobal.org/fr/en/digital-score-report/2F3A4E2EF1AA7E000A2F1CF2094B1D1FA672F88CC671E119D9764E7FF277D4BBb01Wd3pUZ0xIWS9VYnBXc3ZiY1VHQ204NDdPa2g5OVpWUDFvTlUwYXN5eVpGN0Uy',
      color: 'emerald'
    },
    {
      id: 3,
      title: t('certifications.ml'),
      issuer: 'DeepLearning.AI, Stanford',
      issuerLogo: stanfordLogo,
      date: 'Sep 2024',
      credentialId: 'PXIYWQUNFUDX',
      description: t('certifications.ml.description'),
      skills: ['Machine Learning', 'Neural Networks', 'Python', 'TensorFlow', 'Deep Learning'],
      credentialUrl: 'https://coursera.org/verify/specialization/PXIYWQUNFUDX',
      color: 'primary'
    },
    {
      id: 4,
      title: t('certifications.python'),
      issuer: 'IBM',
      issuerLogo: ibmLogo,
      date: 'Dec 2023',
      credentialId: 'KGCAWCQ8R2BW',
      description: t('certifications.python.description'),
      skills: ['Python', 'Data Science', 'AI Development', 'Pandas', 'NumPy'],
      credentialUrl: 'https://coursera.org/share/02f4094cc1adfe8f2e481f744add2ff8',
      color: 'secondary'
    },
    {
      id: 5,
      title: t('certifications.algorithms'),
      issuer: 'University of Colorado Boulder',
      issuerLogo: coloradoLogo,
      date: 'Nov 2022',
      credentialId: 'R5A4ZNVAXDJY',
      description: t('certifications.algorithms.description'),
      skills: ['Algorithms', 'Data Structures', 'Sorting', 'Searching', 'Complexity Analysis'],
      credentialUrl: 'https://coursera.org/share/707783a18068a5c6f024d35c64bce449',
      color: 'accent'
    }
  ]

  const learningPlatforms = [
    {
      name: 'Coursera',
      description: t('certifications.platforms.coursera'),
      logo: courserqaLogo,
      url: 'https://www.coursera.org'
    },
    {
      name: 'Oracle Academy',
      description: t('certifications.platforms.oracle'),
      logo: oracleLogo,
      url: 'https://academy.oracle.com'
    },
    {
      name: 'DataCamp',
      description: t('certifications.platforms.datacamp'),
      logo: datacampLogo,
      url: 'https://www.datacamp.com'
    },
    {
      name: 'DeepLearning.AI',
      description: t('certifications.platforms.deepai'),
      logo: deepaiLogo,
      url: 'https://www.deeplearning.ai'
    },
    {
      name: 'Google Developers',
      description: t('certifications.platforms.google'),
      logo: googledevLogo,
      url: 'https://developers.google.com'
    },
    {
      name: 'GeeksforGeeks',
      description: t('certifications.platforms.geeksforgeeks'),
      logo: geeksforgeeksLogo,
      url: 'https://www.geeksforgeeks.org'
    }
  ]


  return (
    <section id="certifications" className="section-padding">
      <div className="container-responsive">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              {t('certifications.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              {t('certifications.subtitle')}
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="space-y-8 mb-16">
            {certifications.map((cert) => (
              <div key={cert.id} className="project-card p-6 hover-lift">
                <div className="grid lg:grid-cols-4 gap-6 items-start">
                  
                  {/* Certificate Icon & Basic Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-4 lg:flex-col lg:text-center">
                      <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                        <CertificationLogo
                          src={cert.issuerLogo}
                          alt={cert.issuer}
                          className="w-20 h-20 md:w-28 md:h-28 object-contain filter-primary"
                          fallbackClassName="w-20 h-20 md:w-28 md:h-28 text-primary"
                        />
                      </div>
                      <div className="lg:text-center">
                        <div className="text-sm text-muted-foreground flex items-center lg:justify-center">
                          <Calendar className="h-4 w-4 me-1" />
                          {cert.date}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-bold text-card-foreground mb-2">
                      {cert.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold text-primary">{cert.issuer}</span>
                    </div>

                    <DirText className="text-muted-foreground mb-4 leading-relaxed">
                      {cert.description}
                    </DirText>

                    {/* Skills Tags */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">{t('certifications.skillsCovered')}</h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="ps-3 pe-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Credential Info & Actions */}
                  <div className="lg:col-span-1 lg:text-end">
                    <div className="space-y-4">
                      
                      {/* Credential ID */}
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">{t('certifications.credentialId')}</div>
                        <div className="font-mono text-sm break-all">{cert.credentialId}</div>
                      </div>

                      {/* View Credential Button */}
                      <Button asChild variant="outline" size="sm" className="w-full">
                        <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 me-2" />
                          {t('certifications.viewCredential')}
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Learning Platforms */}
          <div className="text-center">
            <h3 className="text-xl font-bold mb-8">{t('certifications.learningPlatforms')}</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
              {learningPlatforms.map((platform, index) => (
                <a
                  key={index}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card p-6 text-center hover-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <CertificationLogo
                      src={platform.logo}
                      alt={platform.name}
                      className="w-12 h-12 md:w-16 md:h-16 object-contain filter-primary"
                      fallbackClassName="w-12 h-12 md:w-16 md:h-16 text-primary"
                    />
                  </div>
                  <h4 className="font-semibold mb-2 text-sm"><DirText>{platform.name}</DirText></h4>
                  <DirText className="text-xs text-muted-foreground">{platform.description}</DirText>
                </a>
              ))}

            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-4 bg-gradient-card border rounded-lg p-6">
              <div>
                <h3 className="font-bold mb-2">{t('certifications.continuousLearning')}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('certifications.continuousLearningDesc')}
                </p>
                <p className="inline-flex items-center justify-center font-medium text-muted-foreground">
                  <Award className="h-4 w-4 me-2" />
                  {t('certifications.viewAllCredentials')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications