import logo from './assets/logo.png'

export default function LandingPage() {
  const services = [
    {
      title: 'Web Development',
      desc: 'Fast, accessible websites, portals and dashboards built with modern frontend architecture.',
      tags: ['React', 'Next.js', 'TypeScript'],
    },
    {
      title: 'Custom Software',
      desc: 'Business applications, SaaS products and internal systems shaped around real workflows.',
      tags: ['Node.js', 'FastAPI', 'PostgreSQL'],
    },
    {
      title: 'Cloud Services',
      desc: 'Secure cloud architecture, migration and infrastructure automation for dependable scale.',
      tags: ['AWS', 'Azure', 'GCP'],
    },
    {
      title: 'Mobile Apps',
      desc: 'Reliable Android, iOS and cross-platform products with clean UX and strong performance.',
      tags: ['React Native', 'Flutter', 'Android'],
    },
    {
      title: 'DevOps & Consulting',
      desc: 'CI/CD, observability, Kubernetes and practical engineering guidance for smoother releases.',
      tags: ['Docker', 'Kubernetes', 'CI/CD'],
    },
    {
      title: 'UI / UX Design',
      desc: 'Product interfaces, prototypes and design systems that make complex tasks feel clear.',
      tags: ['Figma', 'UX Research', 'Systems'],
    },
  ]

  const process = [
    {
      title: 'Discover',
      desc: 'We clarify goals, users, constraints and success metrics before defining the project scope.',
    },
    {
      title: 'Architect',
      desc: 'We map the product, data, infrastructure and delivery plan so execution starts with direction.',
    },
    {
      title: 'Build',
      desc: 'Focused delivery cycles turn the blueprint into tested, usable software with regular reviews.',
    },
    {
      title: 'Operate',
      desc: 'We support reliability, security and maintainability after launch so the product keeps improving.',
    },
  ]

  const tech = [
    'TypeScript',
    'React',
    'Node.js',
    'FastAPI',
    'Python',
    'Java',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'AWS',
    'Azure',
    'GCP',
    'Kubernetes',
  ]

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#111827]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <img src={logo} alt="Shubrahm Infotech" className="h-11 w-11 rounded object-cover ring-1 ring-slate-200" />
            <div>
              <p className="text-lg font-semibold tracking-tight text-slate-950">Shubrahm Infotech</p>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Digital solutions</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-slate-950">Services</a>
            <a href="#about" className="transition hover:text-slate-950">About</a>
            <a href="#process" className="transition hover:text-slate-950">Process</a>
            <a href="#stack" className="transition hover:text-slate-950">Stack</a>
            <a href="#contact" className="transition hover:text-slate-950">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-md bg-[#0f172a] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e293b]"
          >
            Let's Talk
          </a>
        </div>
      </header>

      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#b07a2a]">
                Software development company
              </p>

              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Build reliable web, mobile and cloud software for your business.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
                Shubrahm Infotech helps startups and growing businesses design, develop and maintain secure digital products with practical engineering and clear communication.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-md bg-[#0f172a] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e293b]"
                >
                  Start a Project
                </a>

                <a
                  href="#services"
                  className="rounded-md border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  View Services
                </a>
              </div>

              <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-8">
                {[
                  ['10+', 'Years'],
                  ['120+', 'Projects'],
                  ['99.98%', 'Uptime focus'],
                ].map(([num, label]) => (
                  <div key={num}>
                    <p className="text-2xl font-semibold tracking-tight text-slate-950">{num}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:pl-6">
              <div className="absolute -left-2 top-10 hidden h-28 w-28 rounded-full bg-[#d8a75d]/20 blur-3xl lg:block" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-200/80">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop"
                  alt="Software team reviewing a digital product"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-slate-950/35 via-transparent to-white/10" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/25 bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Product engineering team</p>
                    <p className="mt-1 text-sm text-slate-600">Web, cloud and app development built to scale.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-md bg-slate-100 px-3 py-2">
                      <p className="font-semibold text-slate-950">24/7</p>
                      <p className="text-xs text-slate-500">Cloud ready</p>
                    </div>
                    <div className="rounded-md bg-slate-100 px-3 py-2">
                      <p className="font-semibold text-slate-950">Agile</p>
                      <p className="text-xs text-slate-500">Delivery</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="section-label">Services</p>
            <h2 className="section-title">Technology services for modern businesses.</h2>
            <p className="section-copy">
              From first product launch to enterprise modernization, we bring the engineering, design and cloud experience needed to move with confidence.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-semibold tracking-tight text-slate-950">{service.title}</h3>
                <p className="mt-4 min-h-24 leading-7 text-slate-600">{service.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1fr] lg:px-8">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
                alt="Development team collaborating"
                className="h-full min-h-[360px] w-full object-cover"
              />
            </div>

            <div className="self-center">
              <p className="section-label">About</p>
              <h2 className="section-title">A focused team for dependable digital delivery.</h2>
              <p className="section-copy">
                We work closely with clients to turn business requirements into stable products. Our approach keeps communication direct, priorities clear and technical choices grounded in long-term value.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  ['Practical architecture', 'Systems planned for scale, security and maintainability.'],
                  ['Transparent delivery', 'Regular progress reviews with clear next steps.'],
                  ['Long-term support', 'Reliable maintenance after launch, not just handoff.'],
                  ['Product thinking', 'Design and engineering decisions tied to business outcomes.'],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                    <h3 className="font-semibold text-slate-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="section-label">Process</p>
            <h2 className="section-title">A clear path from idea to launch.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {process.map((item, index) => (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <p className="mb-6 text-sm font-semibold text-[#b07a2a]">0{index + 1}</p>
                <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="bg-[#0f172a] py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="section-label text-[#d8a75d]">Stack</p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Modern tools, proven foundations.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                We choose technology based on reliability, ecosystem strength and the needs of your team.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {tech.map((item) => (
                <div key={item} className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.85fr_1fr] lg:px-8">
            <div>
              <p className="section-label">Contact</p>
              <h2 className="section-title">Let's discuss your next project.</h2>
              <p className="section-copy">
                Share what you want to build, improve or migrate. We will respond with a practical view of scope, timeline and the best way forward.
              </p>

              <div className="mt-10 space-y-5 text-slate-700">
                <a href="mailto:hrm@shubrahminfotech.in" className="block font-semibold hover:text-[#b07a2a]">
                  hrm@shubrahminfotech.in
                </a>
                <p className="font-semibold">Newtown, Kolkata, India</p>
              </div>
            </div>

            <form action="https://formspree.io/f/your-form-id" method="POST" className="rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm lg:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
                <Field label="Company" name="company" placeholder="Optional" />

                <label className="block">
                  <span className="form-label">Service</span>
                  <select name="service" className="form-input">
                    <option>Web Development</option>
                    <option>Custom Software</option>
                    <option>Cloud Services</option>
                    <option>Mobile Apps</option>
                    <option>DevOps & Consulting</option>
                    <option>UI / UX Design</option>
                  </select>
                </label>
              </div>

              <label className="mt-5 block">
                <span className="form-label">Project brief</span>
                <textarea
                  rows="5"
                  name="brief"
                  placeholder="Tell us about the problem, timeline and goals."
                  className="form-input resize-none"
                />
              </label>

              <button type="submit" className="mt-6 rounded-md bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1e293b]">
                Send Brief
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#0f172a] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 text-sm text-slate-300 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Shubrahm Infotech. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Field({ label, name, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <input type={type} name={name} placeholder={placeholder} className="form-input" />
    </label>
  )
}
