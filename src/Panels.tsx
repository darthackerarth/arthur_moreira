import { useState, useRef, useEffect } from "react";
import {
  Network,
  Globe,
  Router,
  BrickWall,
  Server,
  Cloud,
  Monitor,
  Database,
  SwitchCamera,
  Terminal as Shell,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { locale, content, links } from "./data";
export function Earth() {
  const routes = [
    "M131 216 Q302 -7 398 173",
    "M131 216 Q242 150 384 249",
    "M131 216 Q108 322 246 386",
    "M246 386 Q229 173 398 173",
    "M246 386 Q419 242 434 368",
    "M384 249 Q535 91 526 297",
    "M398 173 Q531 136 526 297",
    "M107 184 Q-4 293 246 386",
    "M131 216 Q155 109 264 132",
    "M264 132 Q371 96 398 173",
    "M526 297 Q617 410 434 368",
    "M434 368 Q361 333 384 249",
  ];
  return (
    <div className="earth" aria-hidden>
      <img src="./earth.webp" alt="" />
      <svg viewBox="0 0 600 600">
        <circle
          cx="300"
          cy="300"
          r="246"
          fill="none"
          stroke="#448aff66"
          strokeDasharray="1 6"
        />
        {routes.map((d, i) => (
          <g key={d}>
            <path
              d={d}
              fill="none"
              stroke={i % 3 ? "#428eff" : "#80deff"}
              strokeWidth="1.1"
            />
            <circle className="packet" r="2.5" fill="white">
              <animateMotion
                dur={3 + (i % 5) + "s"}
                repeatCount="indefinite"
                path={d}
              />
            </circle>
          </g>
        ))}
        {[
          [131, 216],
          [398, 173],
          [384, 249],
          [246, 386],
          [434, 368],
          [526, 297],
          [107, 184],
          [264, 132],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="10" stroke="#65ceff" fill="#1780ff55" />
            <circle className="light" r="4" fill="white" />
          </g>
        ))}
      </svg>
    </div>
  );
}
export function Terminal({ pt }: { pt: boolean }) {
  const t = locale(pt),
    { skills, projects } = content(pt);
  const [value, set] = useState(""),
    [full, expand] = useState(false);
  const input = useRef<HTMLInputElement>(null),
    box = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]),
    pos = useRef(0);
  const about = t(
    "Connecting technology. Engineering solutions.",
    "Conectando tecnologia. Criando soluções de engenharia.",
  );
  const who =
    "Arthur Moreira\n" +
    t(
      "Networks · Systems · Security · Cloud",
      "Redes · Sistemas · Segurança · Nuvem",
    );
  const dirs =
    "networking/  systems/  cybersecurity/  cloud/  datacenters/  development/";
  const [lines, update] = useState([
    ["whoami", who],
    ["cat about.txt", about],
    ["ls skills/", dirs],
  ]);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [lines]);
  const commands =
    "help whoami about skills projects experience education contact github linkedin clear ls pwd cat neofetch fastfetch tree history date echo sudo".split(
      " ",
    );
  function run() {
    const raw = value.trim();
    if (!raw) return;
    const h = history.current;
    h.push(raw);
    pos.current = h.length;
    set("");
    const [cmd, ...args] = raw.split(/ +/),
      arg = args.join(" ");
    if (cmd === "clear") {
      update([]);
      return;
    }
    const files = "about.txt  skills/  projects.txt",
      list = projects.map((p) => p[0]).join(" · "),
      fetch =
        "◢◤ AM  │ Arthur Moreira\n       │ Connected Systems\n" +
        skills.map((s) => "  ├─ " + s[0]).join("\n");
    const results = new Map(
      Object.entries({
        help: commands.join("  "),
        whoami: who,
        about,
        skills: skills.map((s) => s[0]).join("\n"),
        projects: list,
        experience: "Space – Technology & Innovation",
        education: "SENAI · Cisco CCNA — " + t("in progress", "em preparação"),
        contact: Object.values(links).join("\n"),
        github: links.GitHub,
        linkedin: links.LinkedIn,
        ls:
          arg.replace(/\/$/, "") === "skills"
            ? dirs
            : arg && arg !== "."
              ? undefined
              : files,
        pwd: "/home/arthur",
        cat:
          arg === "about.txt"
            ? about
            : arg === "projects.txt"
              ? list
              : undefined,
        neofetch: fetch,
        fastfetch: fetch,
        tree:
          ".\n├─ about.txt\n├─ projects.txt\n└─ skills/\n   └─ " +
          dirs.split("  ").join("\n   └─ "),
        history: h.join("\n"),
        date: new Date().toLocaleString(pt ? "pt-BR" : "en-US"),
        echo: arg,
        sudo: t(
          "Permission denied. Simulated shell.",
          "Permissão negada. Shell simulado.",
        ),
      }),
    );
    update([
      ...lines.slice(-60),
      [
        raw,
        results.get(cmd) ??
          t(
            "Unknown command or file. Try help.",
            "Comando ou arquivo desconhecido. Use help.",
          ),
      ],
    ]);
  }
  const prompt = (
    <span>
      <b>arthur@moreira</b>:<em>~</em>${" "}
    </span>
  );
  return (
    <article
      className={full ? "full" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") expand(false);
      }}
    >
      <div className="bar">
        <i className="lights" />
        <span>
          <Shell size={16} /> arthur@moreira: ~
        </span>
        <button
          aria-label={t("Toggle size", "Alternar tamanho")}
          onClick={() => expand(!full)}
        >
          {full ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>
      <div
        className="console"
        ref={box}
        onClick={() => {
          if (!getSelection()?.toString()) input.current?.focus();
        }}
      >
        <div role="log">
          {lines.map(([c, r], i) => (
            <div key={i}>
              {prompt}
              <strong>{c}</strong>
              <pre className={c.startsWith("ls") ? "blue" : ""}>{r}</pre>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run();
          }}
        >
          {prompt}
          <label className={value ? "" : "empty"}>
            <input
              ref={input}
              aria-label="Terminal"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={256}
              value={value}
              onChange={(e) => set(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab" && value && !e.shiftKey) {
                  const match = [
                    ...commands,
                    "cat about.txt",
                    "cat projects.txt",
                    "ls skills/",
                  ].find((c) => c.startsWith(value) && c !== value);
                  if (match) {
                    e.preventDefault();
                    set(match);
                  }
                }
                if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  pos.current = Math.max(
                    0,
                    Math.min(
                      history.current.length,
                      pos.current + (e.key === "ArrowUp" ? -1 : 1),
                    ),
                  );
                  set(history.current[pos.current] ?? "");
                }
              }}
            />
          </label>
        </form>
      </div>
      <small>
        {t("Type", "Digite")} <b>help</b>{" "}
        {t("for commands · Simulated shell", "para comandos · Shell simulado")}
      </small>
    </article>
  );
}
export function Topology({ pt }: { pt: boolean }) {
  const t = locale(pt),
    [selected, pick] = useState(-1);
  const nodes = [
    [10, 16, Globe, "Internet", t("External networks", "Redes externas")],
    [
      36,
      16,
      Router,
      "Edge Router",
      t("Routes traffic to the provider", "Encaminha tráfego ao provedor"),
    ],
    [
      64,
      16,
      BrickWall,
      "Firewall",
      t("Filters traffic between security zones", "Filtra tráfego entre zonas"),
    ],
    [
      90,
      16,
      Cloud,
      t("Cloud", "Nuvem"),
      t(
        "Remote services over a secure tunnel",
        "Serviços remotos por túnel seguro",
      ),
    ],
    [
      64,
      48,
      Network,
      "Core",
      t("High-speed campus backbone", "Núcleo de alta velocidade"),
    ],
    [
      36,
      48,
      Server,
      "Data Center",
      t("Aggregates server connections", "Agrega conexões dos servidores"),
    ],
    [
      10,
      48,
      Database,
      "Windows",
      t("Domain and directory services", "Serviços de domínio e diretório"),
    ],
    [
      10,
      80,
      Server,
      "Linux",
      t("Hosts internal applications", "Hospeda aplicações internas"),
    ],
    [
      64,
      80,
      SwitchCamera,
      t("Distribution", "Distribuição"),
      t("Aggregates access switches", "Agrega switches de acesso"),
    ],
    [
      36,
      80,
      Router,
      t("Access", "Acesso"),
      t("Connects end devices to VLANs", "Conecta dispositivos às VLANs"),
    ],
    [
      90,
      80,
      Monitor,
      t("Clients", "Estações"),
      t("Workstations on the local network", "Estações na rede local"),
    ],
  ] as const;
  return (
    <article>
      <div className="bar">
        <span>
          <Network color="#60a5fa" />
          {t("Network Topology", "Topologia de Rede")}
        </span>
        <code>● {t("Simulation", "Simulação")}</code>
      </div>
      <div className="map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[
            "M10 16H90",
            "M64 16V48H10",
            "M36 48L10 80",
            "M64 48V80H36",
            "M36 80V94H90V80",
          ].map((d) => (
            <g key={d}>
              <path d={d} />
              <path d={d} className="flow" />
            </g>
          ))}
        </svg>
        {nodes.map(([x, y, Icon, name], i) => (
          <button
            key={name}
            aria-pressed={selected === i}
            onClick={() => pick(i)}
            style={{
              left: x + "%",
              top: y + "%",
              color: [
                "#48cdff",
                "#539aff",
                "#ff9950",
                "#b981ff",
                "#539aff",
                "#22d3ee",
                "#60a5fa",
                "#ffc34b",
                "#ac81ff",
                "#4cdfaa",
                "#60a5fa",
              ][i],
            }}
          >
            <Icon />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <small aria-live="polite">
        {nodes[selected]?.[4] ??
          t(
            "Select a device to inspect its role",
            "Selecione um dispositivo para ver sua função",
          )}
      </small>
    </article>
  );
}
