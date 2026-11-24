import team1 from '@/assets/images/team/1.png'
import team2 from '@/assets/images/team/2.png'
import team3 from '@/assets/images/team/3.png'
import team4 from '@/assets/images/team/4.png'
import Image, { StaticImageData } from 'next/image'

export type TeamType = {
  name: string
  role: string
  description: string
  image: StaticImageData
}

const teamData: TeamType[] = [
  {
    name: 'Research & Formulations',
    role: 'Coating Chemistry Specialists',
    description: 'Developing high-solids polyurethane and nitrocellulose formulations engineered for high gloss, flow, and weather resilience.',
    image: team2,
  },
  {
    name: 'Industrial Finishing',
    role: 'Application Specialists',
    description: 'Advising furniture workshops, joinery manufacturers, and interior contractors on optimal spray setups and coat schedules.',
    image: team4,
  },
  {
    name: 'Quality Assurance',
    role: 'Batch Testing & Standards',
    description: 'Ensuring strict viscosity, drying-time predictability, adhesion metrics, and exact shade calibration across every batch.',
    image: team1,
  },
  {
    name: 'Client Support & Trade',
    role: 'B2B & Distribution Services',
    description: 'Facilitating reliable nationwide logistics, custom bulk orders, sample supply, and responsive technical advisory.',
    image: team3,
  },
]

const Team = () => {
  return (
    <section className="bg-default-950 relative size-full overflow-hidden py-20 md:py-25">
      <div className="container-fluid">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary text-xs font-bold uppercase tracking-widest block mb-2">
            The Specialists Behind Goodfine
          </span>
          <h2 className="text-default-50 text-3xl font-medium sm:text-4xl lg:text-5xl leading-[1.2]">
            Dedicated to <span className="text-default-400">superior finishing</span>
          </h2>
          <p className="text-default-300 mt-3 text-sm sm:text-base">
            From formulation chemists to workshop application consultants, our team ensures every product meets exacting professional standards.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamData.map((member, index) => (
            <div
              key={index}
              className="bg-default-700/60 border border-default-700 rounded-2xl p-6 sm:p-7.5 flex flex-col justify-between transition-all duration-300 hover:border-primary/50 hover:bg-default-700"
            >
              <p className="text-default-300 mb-8 text-sm leading-relaxed">{member.description}</p>

              <div className="flex items-center gap-4 pt-4 border-t border-default-700/80">
                <Image src={member.image} alt={member.name} className="size-14 rounded-xl object-cover shrink-0" />
                <div>
                  <h3 className="text-primary font-semibold text-base leading-snug">{member.name}</h3>
                  <div className="text-xs text-default-400 mt-0.5">{member.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
