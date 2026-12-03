import { createRoot } from "react-dom/client"
import DoodleCrewFooter, { type CrewMember } from "@/components/ui/doodle-crew-footer"
import LetterformHero from "@/components/ui/letterform-hero"
import { projectAnchor } from "../content.js"
import "../script.js"
import "./index.css"

declare global {
  interface Window {
    PORTFOLIO: {
      name: string
      role: string
      location: string
      links: { email: string; github: string; linkedin: string }
      projects: { title: string; category: string; year: string }[]
    }
  }
}

const crew: CrewMember[] = [
  { kind: "bird", letter: 0, seat: "top", says: "Try stepping through DNS in Raze." },
  { kind: "mushroom", letter: 5, seat: "front", scale: 0.85, says: "The ESP32 scanner measures Wi-Fi signal strength." },
  { kind: "cat", letter: 9, seat: "front", flip: true, says: "CircuitCheck uses native KiCad checks." },
]

function PortfolioFooter() {
  const { name, location, links } = window.PORTFOLIO

  return (
    <DoodleCrewFooter
      wordmark="SHUBHANSHU"
      brand={name}
      blurb={location}
      tagline=""
      columns={[
        { title: "Work", links: [{ label: "Projects", href: "#work" }, { label: "Awards", href: "#achievements" }] },
        { title: "Background", links: [{ label: "About", href: "#about" }, { label: "Certifications", href: "#certifications" }] },
        { title: "Contact", links: [{ label: "Email", href: `mailto:${links.email}` }] },
      ]}
      actions={[]}
      copyright={`© ${new Date().getFullYear()} ${name}`}
      legal={[]}
      socials={[{ label: "GitHub", href: links.github }, { label: "LinkedIn", href: links.linkedin }]}
      crew={crew}
      doodles={["star", "sparkle"]}
      doodleCount={4}
      preset="night"
      palette={{ background: "#171b1e", ink: "#f3ede3", accent: "#e5bb93" }}
      fontFamily={'Manrope, "DM Sans", sans-serif'}
      height="560px"
    />
  )
}

const footerRoot = document.getElementById("portfolio-footer-root")
if (footerRoot) createRoot(footerRoot).render(<PortfolioFooter />)


const projectCovers = [
  "repeating-linear-gradient(0deg, transparent 0 18px, #f3ede334 19px 20px), linear-gradient(128deg, #b4d6d1, #548985 52%, #e2c0a0)",
  "repeating-radial-gradient(ellipse at 68% 52%, transparent 0 15px, #f5e2bc63 16px 17px), linear-gradient(130deg, #e1b286, #ab7659)",
  "repeating-linear-gradient(120deg, transparent 0 24px, #f3ede336 25px 28px), linear-gradient(110deg, #d4c6ec, #8770a7)",
  "repeating-linear-gradient(90deg, transparent 0 28px, #e6d2ba62 29px 31px), linear-gradient(115deg, #acc9ed, #5675b6)",
  "repeating-linear-gradient(0deg, transparent 0 20px, #f3ede348 21px 23px), linear-gradient(115deg, #cddaab, #718c68)",
  "repeating-linear-gradient(145deg, transparent 0 16px, #f3ede341 17px 19px), linear-gradient(120deg, #e9b1ad, #a57681)",
]

const heroRoot = document.getElementById("portfolio-hero-root")
if (heroRoot) {
  const { name, role, location, projects } = window.PORTFOLIO

  createRoot(heroRoot).render(
    <LetterformHero
      name={name}
      word={name.replace(" ", "\n")}
      role={role}
      note={location}
      projects={projects.map((project, index) => ({
        title: project.title,
        kind: project.category,
        year: project.year,
        href: "#" + projectAnchor(project.title),
        cover: projectCovers[index % projectCovers.length],
      }))}
    />,
  )
}
