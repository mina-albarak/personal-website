import { hero_section } from "@/components/sections/hero-section"
import { about_section } from "@/components/sections/about-section"
import { currently_listening_section } from "@/components/sections/currently-listening-section"
import { playlists_section } from "@/components/sections/playlists-section"
import { pinterest_section } from "@/components/sections/pinterest-section"
import { experience_section } from "@/components/sections/experience-section"
import { timeline_section } from "@/components/sections/timeline-section"
import { contact_section } from "@/components/sections/contact-section"

export default function home() {
  return (
    <main>
      {hero_section()}
      {about_section()}
      {currently_listening_section()}
      {playlists_section()}
      {pinterest_section()}
      {experience_section()}
      {timeline_section()}
      {contact_section()}
    </main>
  )
}