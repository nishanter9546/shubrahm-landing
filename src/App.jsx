import logo from './assets/logo.png'
export default function LandingPage() {
  const services = [
    {
      title: 'Web Development',
      desc: 'Marketing sites, dashboards and high‑traffic web platforms built with React, Next.js, TypeScript and modern edge runtimes.',
      tags: ['React', 'Next.js', 'TypeScript'],
    },
    {
      title: 'Custom Software',
      desc: 'End‑to‑end SaaS platforms, internal tools and ERP modules modeled around your workflows.',
      tags: ['FastAPI', 'Node.js', 'PostgreSQL'],
    },
    {
      title: 'Cloud Services',
      desc: 'AWS, Azure and GCP architecture, migration and infrastructure automation built for scale.',
      tags: ['AWS', 'Azure', 'GCP'],
    },
    {
      title: 'Mobile Apps',
      desc: 'iOS, Android and cross‑platform mobile experiences crafted with performance and usability in mind.',
      tags: ['React Native', 'Flutter', 'Android'],
    },
    {
      title: 'DevOps & Consulting',
      desc: 'CI/CD pipelines, Kubernetes, observability and engineering practices that keep delivery calm and reliable.',
      tags: ['Docker', 'Kubernetes', 'CI/CD'],
    },
    {
      title: 'UI / UX Design',
      desc: 'Elegant interfaces, design systems and user‑focused experiences that respect your customer’s attention.',
      tags: ['Figma', 'UX Research', 'Prototyping'],
    },
  ]

  const process = [
    {
      title: 'Discover',
      desc: 'We start with a deep listening exercise — your business, users and constraints translated into a sharp project thesis.',
    },
    {
      title: 'Architect',
      desc: 'Infrastructure, systems design and technical blueprinting before a single line of code is written.',
    },
    {
      title: 'Build',
      desc: 'Small, focused teams ship weekly. Quality is enforced by tooling and thoughtful engineering.',
    },
    {
      title: 'Operate',
      desc: 'Monitoring, reliability, security and long‑term maintainability designed into every release.',
    },
  ]

  const tech = [
    'TypeScript',
    'Node.js',
    'FastAPI',
    'Python',
    'Go',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'AWS',
    'Azure',
    'GCP',
    'Kubernetes',
  ]

  return (
    <div className="bg-[#f5f1eb] text-[#171717] min-h-screen font-serif">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#f5f1eb]/95 backdrop-blur border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
  <img
    src={logo}
    alt="Shubrahm Infotech"
    className="h-12 w-auto"
  />

  <div>
    <h1 className="text-2xl tracking-tight">
      Shubrahm{' '}
      <span className="italic text-[#b88b4a]">
        Infotech
      </span>
    </h1>
  </div>
</div>

          <nav className="hidden md:flex gap-10 text-sm font-sans text-black/70">
            <a href="#services" className="hover:text-black transition">Services</a>
            <a href="#about" className="hover:text-black transition">About</a>
            <a href="#process" className="hover:text-black transition">Process</a>
            <a href="#stack" className="hover:text-black transition">Stack</a>
            <a href="#contact" className="hover:text-black transition">Contact</a>
          </nav>

          <a
            href="#contact"
            className="bg-[#111827] text-white px-6 py-3 text-sm font-sans rounded-sm hover:opacity-90 transition"
          >
            Let’s Talk →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="flex items-center gap-4 mb-8 text-xs uppercase tracking-[0.3em] font-sans text-black/60">
            <div className="w-12 h-px bg-black/40"></div>
            EST. 2014 — A DIGITAL ENGINEERING STUDIO
          </div>

          <h2 className="text-6xl md:text-8xl leading-none tracking-tight mb-10">
            Software, crafted
            <br />
            with the patience of
            <span className="italic text-[#b88b4a]"> an architect.</span>
          </h2>

          <p className="text-xl text-black/65 leading-relaxed max-w-2xl font-sans mb-12">
            Shubrahm Infotech partners with founders and enterprises to design,
            build and operate web platforms, mobile products, cloud
            infrastructure and bespoke software engineered to outlast trends.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="bg-[#111827] text-white px-8 py-5 text-sm font-sans hover:opacity-90 transition"
            >
              Start a Project ↗
            </a>

            <a
              href="#services"
              className="font-sans text-black/70 hover:text-black"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
            alt="Office"
            className="w-full h-[650px] object-cover"
          />

          <div className="absolute bottom-6 left-6 bg-black text-white text-xs tracking-[0.3em] px-5 py-3 font-sans uppercase">
            Office / Kolkata
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t border-black/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            ['10+', 'Years engineering'],
            ['120+', 'Products shipped'],
            ['38', 'Clients worldwide'],
            ['99.98%', 'Avg. uptime delivered'],
          ].map(([num, label]) => (
            <div key={num}>
              <h3 className="text-5xl mb-2">{num}</h3>
              <p className="font-sans text-black/60 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid lg:grid-cols-2 gap-20 mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] font-sans text-black/50 mb-5">
              02 — Services
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight">
              Six disciplines,
              <br />
              one studio,
              <span className="italic text-[#b88b4a]"> one craftsman’s standard.</span>
            </h2>
          </div>

          <div className="flex items-end">
            <p className="font-sans text-black/65 text-lg leading-relaxed">
              We work as an embedded extension of your team — bringing
              engineering rigour, thoughtful design and cloud-native experience
              to every engagement.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-0 border border-black/10">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="p-10 border-b border-r border-black/10 min-h-[300px] hover:bg-white/40 transition"
            >
              <p className="font-sans text-xs tracking-[0.3em] text-black/40 mb-8">
                0{index + 1}
              </p>

              <h3 className="text-4xl mb-6">{service.title}</h3>

              <p className="font-sans text-black/65 leading-relaxed mb-8">
                {service.desc}
              </p>

              <div className="flex flex-wrap gap-3">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-sans"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
            alt="Team"
            className="w-full h-[650px] object-cover"
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] font-sans text-black/50 mb-5">
            03 — About
          </p>

          <h2 className="text-5xl md:text-6xl leading-tight mb-10">
            A small, senior studio.
            <span className="italic text-[#b88b4a]"> Deliberate by design.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10 font-sans text-black/65 leading-relaxed text-lg mb-16">
            <p>
              Shubrahm Infotech is a senior-only software studio. No second-hand
              thinking, no inflated teams. Every engagement is staffed with
              engineers and designers who have shipped products used by
              millions.
            </p>

            <p>
              We work in long arcs, not sprints-for-the-sake-of-sprints. The
              output is software that is calm to operate, easy to change and
              quietly excellent in the details.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-black/10 pt-10">
            {[
              ['A+', 'Engineering pedigree'],
              ['7', 'Time zones served'],
              ['94%', 'Client retention'],
              ['0', 'Outsourced work'],
            ].map(([num, label]) => (
              <div key={num}>
                <h3 className="text-4xl mb-2">{num}</h3>
                <p className="font-sans text-sm text-black/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="max-w-7xl mx-auto px-6 py-28">
        <p className="text-xs uppercase tracking-[0.3em] font-sans text-black/50 mb-5">
          04 — Process
        </p>

        <h2 className="text-5xl md:text-6xl leading-tight mb-16">
          How we work.
          <br />
          <span className="italic text-[#b88b4a]">
            Quietly, in four movements.
          </span>
        </h2>

        <div className="grid md:grid-cols-4 border border-black/10">
          {process.map((item, index) => (
            <div
              key={item.title}
              className="p-10 border-r border-black/10 min-h-[300px]"
            >
              <p className="font-sans text-xs tracking-[0.3em] text-black/40 mb-10">
                0{index + 1}
              </p>

              <h3 className="text-3xl mb-6">{item.title}</h3>

              <p className="font-sans text-black/65 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="bg-[#10151d] text-white py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] font-sans text-white/50 mb-5">
            05 — Stack
          </p>

          <h2 className="text-5xl md:text-6xl leading-tight mb-20">
            Tools we trust.
            <br />
            <span className="italic text-[#b88b4a]">
              Chosen for longevity, not novelty.
            </span>
          </h2>

          <div className="flex flex-wrap gap-x-10 gap-y-8 text-5xl md:text-6xl text-white/90 mb-16">
            {tech.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <p className="font-sans text-white/60 max-w-2xl text-lg leading-relaxed">
            We are tool-agnostic but standards-rigorous. The right stack is the
            one your team can confidently evolve five years from today.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#10151d] text-white py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] font-sans text-white/50 mb-5">
              07 — Contact
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight mb-10">
              Start a quiet
              <br />
              <span className="italic text-[#b88b4a]">conversation.</span>
            </h2>

            <p className="font-sans text-white/65 text-lg leading-relaxed mb-14 max-w-xl">
              Tell us about the problem, the team and the timeline. We’ll come
              back with a short, honest read on whether we’re the right studio
              for the work.
            </p>

            <div className="space-y-8 font-sans">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
                  Email
                </p>
                <a
                  href="mailto:hrm@shubrahminfotech.in"
                  className="text-lg hover:text-[#b88b4a]"
                >
                  hrm@shubrahminfotech.in
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
                  Phone
                </p>
                <a
                  href="tel:+917004512038"
                  className="text-lg hover:text-[#b88b4a]"
                >
                  +91 70045 12038
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
                  Office
                </p>
                <p className="text-lg">Newtown, Kolkata — India</p>
              </div>
            </div>
          </div>

          <div>
            <form
              action="https://formspree.io/f/your-form-id"
              method="POST"
              className="space-y-10"
            >
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-sans">
                    01 — Your name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Jane Doe"
                    className="w-full bg-transparent border-b border-white/20 pb-4 outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-sans">
                    02 — Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="jane@company.com"
                    className="w-full bg-transparent border-b border-white/20 pb-4 outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-sans">
                    03 — Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Optional"
                    className="w-full bg-transparent border-b border-white/20 pb-4 outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-sans">
                    04 — Service
                  </label>
                  <select
                    name="service"
                    className="w-full bg-transparent border-b border-white/20 pb-4 outline-none font-sans"
                  >
                    <option className="text-black">Web Development</option>
                    <option className="text-black">Custom Software</option>
                    <option className="text-black">Cloud Services</option>
                    <option className="text-black">Mobile Apps</option>
                    <option className="text-black">DevOps & Consulting</option>
                    <option className="text-black">UI / UX Design</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-sans">
                  05 — A short brief
                </label>
                <textarea
                  rows="6"
                  name="brief"
                  placeholder="Tell us about the problem you're solving and the timeline you have in mind."
                  className="w-full bg-transparent border-b border-white/20 pb-4 outline-none font-sans resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 pt-4">
                <p className="font-sans text-sm text-white/50 max-w-md">
                  We respond personally within one business day. No marketing
                  sequences, no chatbots.
                </p>

                <button
                  type="submit"
                  className="bg-white text-black px-10 py-4 font-sans hover:opacity-90 transition"
                >
                  Send Brief ↗
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#10151d] text-white border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-3xl mb-6">
              Shubrahm <span className="italic text-[#b88b4a]">Infotech</span>
            </h3>

            <p className="font-sans text-white/60 leading-relaxed max-w-md">
              A senior software studio building web, mobile, cloud and bespoke
              software for founders and enterprises that care about the work.
            </p>
          </div>

          <div>
            <h4 className="font-sans uppercase tracking-[0.3em] text-xs text-white/40 mb-5">
              Studio
            </h4>

            <div className="space-y-3 font-sans text-white/70">
              <a href="#about" className="block hover:text-white">About</a>
              <a href="#process" className="block hover:text-white">Process</a>
              <a href="#stack" className="block hover:text-white">Stack</a>
              <a href="#contact" className="block hover:text-white">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-sans uppercase tracking-[0.3em] text-xs text-white/40 mb-5">
              Services
            </h4>

            <div className="space-y-3 font-sans text-white/70">
              <p>Web Development</p>
              <p>Custom Software</p>
              <p>Cloud Services</p>
              <p>Mobile Apps</p>
              <p>DevOps & Consulting</p>
              <p>UI / UX Design</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 font-sans text-sm text-white/40">
          <p>© 2026 Shubrahm Infotech. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">GitHub</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
