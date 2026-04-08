import { getProjects } from "../../lib/api"
import Hero from "@/app/components/Hero"
import SocialMedia from "@/app/components/SocialMedia"
import TechStack from "@/app/components/TechStack"
import FeaturedProjects from "@/app/components/FeaturedProjects"
import Footer from "@/app/components/Footer"
import About from "@/app/components/About"
import ScrollReveal from "@/app/components/effect/ScrollReveal"
import CursorEffect from "@/app/components/effect/CursorEffect"
import SkillEffect from "@/app/components/effect/SkillEffect"
import Project from "@/app/components/Project"
import Contact from "@/app/components/Contac"
import BackgroundBlobs from "@/app/components/effect/BackgroundBlobs"

export default async function Home() {

  let projects = []
  try {
    const data = await getProjects()
    projects = data?.data || []
  } catch (error) {
    console.error("Failed to fetch projects:", error)
  }

  return (
    <main>

      <Hero />
        <ScrollReveal />
        <CursorEffect />
        <SkillEffect />
        <SocialMedia />
        <BackgroundBlobs />
      <About />
      <Project projects={projects} />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  )
  
}