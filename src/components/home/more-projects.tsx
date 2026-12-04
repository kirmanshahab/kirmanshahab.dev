const projects = [
  { name: "Curve DeFi on Casper", org: "Scytale Labs", summary: "Connected Rust smart contracts to JavaScript clients and the web app, with GraphQL queries and mutations tested end to end, from minting tokens to transactions.", stack: ["Rust", "GraphQL", "React"] },
  { name: "Tradex", org: "Scytale Labs", summary: "Frontend of a blockchain trading platform: orders, transactions, reports and an admin dashboard.", stack: ["React", "Next.js", "MUI"] },
  { name: "Kryptnex", org: "Scytale Labs", summary: "A cryptocurrency wallet and transaction app for iOS and Android.", stack: ["React Native", "TypeScript"] },
  { name: "Xmana and RobotDrop", org: "Scytale Labs", summary: "Frontend features for two Web3 products.", stack: ["React"] },
  { name: "AI voice agents", org: "XisLabs", summary: "Voice agents that answer calls, take orders and handle client questions, with every call recorded against the right customer.", stack: ["ElevenLabs", "Twilio", "NestJS"] },
  { name: "250sqft", org: "Freelance", summary: "A real estate web app for browsing and listing properties.", stack: ["React"] },
];

export function MoreProjects() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
      {projects.map((p, i) => (
        <li key={p.name} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex flex-col gap-3 bg-surface p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-h3 text-ink">{p.name}</h3>
            <p className="micro shrink-0">{p.org}</p>
          </div>
          <p className="text-small text-muted">{p.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-1" aria-label="Stack">
            {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
