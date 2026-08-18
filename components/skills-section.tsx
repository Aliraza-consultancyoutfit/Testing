import { skills } from '@/lib/content'

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Skills</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              What I work with
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
              </div>
              <div
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
