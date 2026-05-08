import { createFileRoute } from '@tanstack/react-router'
import { 
  ArrowUpRight, 
  Fingerprint, 
  Cloud, 
  FileEdit, 
  Binary, 
  BookOpen,
  Image
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  const services = [
    { 
      name: 'Seafile', 
      href: 'https://drive.mgcloud.be', 
      icon: <Cloud size={18} strokeWidth={1.5} /> 
    },
    { 
      name: 'Photos', 
      href: 'https://photos.mgcloud.be', 
      icon: <Image size={18} strokeWidth={1.5} /> 
    },
    { 
      name: 'Overleaf', 
      href: 'https://overleaf.mgcloud.be', 
      icon: <FileEdit size={18} strokeWidth={1.5} /> 
    },
    { 
      name: 'Jupyter', 
      href: 'https://jupyter.mgcloud.be', 
      icon: <Binary size={18} strokeWidth={1.5} /> 
    },
    { 
      name: 'Authentik', 
      href: 'https://authentik.mgcloud.be', 
      icon: <Fingerprint size={18} strokeWidth={1.5} /> 
    },
    { 
      name: 'Outline', 
      href: 'https://docs.mgcloud.be', 
      icon: <BookOpen size={18} strokeWidth={1.5} /> 
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 font-mono transition-colors duration-300">
      <main className="max-w-2xl mx-auto px-6 py-24 sm:py-40">
        
        {/* Header with slashes */}
        <header className="mb-24 flex items-baseline gap-3">
          <span className="text-zinc-300 animate-pulse dark:text-zinc-800 font-light text-3xl tracking-tighter select-none">
            ///
          </span>
          <h1 className="text-4xl font-bold tracking-tighter uppercase">
            MgCloud<span className="animate-pulse text-zinc-300">.</span>
          </h1>
        </header>

        {/* List with clean icons */}
        <nav className="flex flex-col">
          {services.map((service) => (
            <a
              key={service.name}
              href={service.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 border-b border-zinc-100 dark:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-900/30 px-2 -mx-2 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <span className="text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  {service.icon}
                </span>
                <span className="text-lg font-medium tracking-tight">
                  {service.name}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <ArrowUpRight 
                  size={16} 
                  className="text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" 
                />
              </div>
            </a>
          ))}
        </nav>

        {/* Minimal Footer */}
        <footer className="mt-32 flex justify-between items-center opacity-30 text-[10px] uppercase tracking-[0.3em]">
          <p>© 2026 // mgcloud</p>
          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 self-center" />
          </div>
        </footer>
      </main>
    </div>
  )
}