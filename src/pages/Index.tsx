import Header from '@/components/portfolio/Header'
import Hero from '@/components/portfolio/Hero'
import About from '@/components/portfolio/About'
import Education from '@/components/portfolio/Education'
import Experience from '@/components/portfolio/Experience'
import Projects from '@/components/portfolio/Projects'
import Skills from '@/components/portfolio/Skills'
import Certifications from '@/components/portfolio/Certifications'
import Awards from '@/components/portfolio/Awards'
import Contact from '@/components/portfolio/Contact'
import BackgroundParticles from '@/components/ui/BackgroundParticles'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

const SectionScene = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion()

  return (
    <m.div
      className="section-scene min-w-0"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}

const Index = () => {
  return (
    <LazyMotion features={domAnimation}>
      <div className="relative isolate min-h-screen min-h-[100dvh] bg-background selection:bg-primary/20 selection:text-foreground">
        <BackgroundParticles />
        <Header />
        <main>
          {[Hero, About, Education, Experience, Projects, Skills, Certifications, Awards, Contact].map((Component) => (
            <SectionScene key={Component.name}><Component /></SectionScene>
          ))}
        </main>
      </div>
    </LazyMotion>
  );
};

export default Index;
