import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  intro: string
}

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className="section-heading-block">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-intro">{intro}</p>
    </Reveal>
  )
}
