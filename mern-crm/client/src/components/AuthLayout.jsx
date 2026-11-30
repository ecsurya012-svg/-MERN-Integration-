import Logo from './Logo.jsx';

const stages = [
  { name: 'Lead', color: 'bg-lead', width: 'w-full', text: 'Someone you are talking to' },
  { name: 'Active', color: 'bg-[#2fbf93]', width: 'w-3/4', text: 'A customer you work with now' },
  { name: 'Inactive', color: 'bg-[#a9b3c6]', width: 'w-1/2', text: 'A customer who has gone quiet' },
];

// Shared two-column frame for the Login and Register pages.
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[5fr_6fr] lg:grid-rows-1">
      <aside className="flex flex-col bg-ink px-5 py-5 text-white sm:px-8 lg:justify-between lg:p-14">
        <Logo />

        <div className="hidden max-w-md lg:block">
          <p className="font-display text-5xl leading-[1.08] font-bold tracking-tight">
            Know where every customer stands.
          </p>
          <ul className="mt-12 space-y-6">
            {stages.map((stage) => (
              <li key={stage.name}>
                <span className={`block h-2.5 rounded-full ${stage.color} ${stage.width}`} />
                <p className="mt-2 text-white/75">
                  <strong className="font-semibold text-white">{stage.name}:</strong> {stage.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-sm text-white/60 lg:block">
          Built with MongoDB, Express, React and Node.js
        </p>
      </aside>

      <main className="flex items-start justify-center px-5 py-10 sm:px-8 lg:items-center">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl">{title}</h1>
          <p className="mt-2 mb-8 text-muted">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
