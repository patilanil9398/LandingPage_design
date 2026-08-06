import { useCallback, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import FileModal from './components/FileModal'
import {
  Hero, TrustBar, BeforeAfter, Manifesto,
  PillarLibrary, PillarStudio, PillarFile,
  YourStack, Blueprints, Economics, Privacy, FinalCta,
} from './components/Sections'
import {
  Steps, Anatomy, Personas, Differentiators, Calculator, Faq, Badges,
} from './components/Deep'

/* Page order — promise → proof → pain → how → product → anatomy →
   persona → compatibility → evidence → economics → trust → close.   */
export default function App() {
  const [fileOpen, setFileOpen] = useState(false)
  const openFile  = useCallback(() => setFileOpen(true), [])
  const closeFile = useCallback(() => setFileOpen(false), [])

  return (
    <>
      <a className="fo-skip-link" href="#main">Skip to content</a>

      <Header onOpenFile={openFile} />

      <main id="main">
        <Hero onOpenFile={openFile} />          {/* 02 promise    */}
        <TrustBar />                            {/* 03 proof      */}
        <BeforeAfter />                         {/* 04 pain       */}
        <Steps />                               {/* 05 how        */}
        <Manifesto />                           {/* 06 transition */}
        <PillarLibrary />                       {/* 07 product 1  */}
        <PillarStudio />                        {/* 08 product 2  */}
        <PillarFile onOpenFile={openFile} />    {/* 09 product 3  */}
        <Anatomy />                             {/* 10 depth      */}
        <Personas />                            {/* 11 persona    */}
        <YourStack />                           {/* 12 compat     */}
        <Blueprints />                          {/* 13 evidence   */}
        <Economics />                           {/* 14 economics  */}
        <Calculator />                          {/* 15 economics  */}
        <Differentiators />                     {/* 16 why us     */}
        <Privacy />                             {/* 17 trust      */}
        <Faq />                                 {/* 18 objections */}
        <FinalCta onOpenFile={openFile} badges={<Badges />} />  {/* 19 close */}
      </main>

      <Footer onOpenFile={openFile} />
      <FileModal open={fileOpen} onClose={closeFile} />
    </>
  )
}
