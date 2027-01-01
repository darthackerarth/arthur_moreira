import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  Globe,
  Network,
  Server,
  Shield,
  Cloud,
  Code,
  Plus,
  Mail,
} from "lucide-react";
import { links, whatsapp, content, locale } from "./data";
import { Topology, Terminal, Earth } from "./Panels";
import "./style.css";
type Repo = { name: string; language: string | null; pushed_at: string };
function Activity({ pt }: { pt: boolean }) {
  const [repos, set] = useState<Repo[]>([]);
  useEffect(() => {
    async function load() {
      try {
        const old = JSON.parse(localStorage.getItem("publicRepos") || "null");
        if (old) {
          set(old.data);
          if (Date.now() - old.time < 3600000) return;
        }
      } catch {
        /* storage disabled */
      }
      try {
        const r = await fetch(
          "https://api.github.com/users/darthackerarth/repos?type=owner&sort=pushed&per_page=100",
        );
        if (!r.ok) return;
        const data = (await r.json())
          .filter((item: { private: boolean }) => !item.private)
          .map(({ name, language, pushed_at }: Repo) => ({
            name,
            language,
            pushed_at,
          }));
        set(data);
        localStorage.setItem(
          "publicRepos",
          JSON.stringify({ data, time: Date.now() }),
        );
      } catch {
        /* direct links remain available */
      }
    }
    load();
  }, []);
  const t = locale(pt);
  return (
    <>
      <h3>{t("GitHub activity", "Atividade no GitHub")}</h3>
      {repos.length > 0 && (
        <>
          <p>
            {repos.length}{" "}
            {t(
              "public repositories · Primary languages",
              "repositórios públicos · Linguagens principais",
            )}{" "}
            —{" "}
            {[...new Set(repos.map((r) => r.language).filter(Boolean))].join(
              ", ",
            )}
          </p>
          {repos
            .filter((repo) => repo.name !== "beluga-moldes-utilidades")
            .slice(0, 3)
            .map((r) => (
              <a
                className="row"
                key={r.name}
                href={links.GitHub + "/" + encodeURIComponent(r.name)}
              >
                {r.name} <code>{r.pushed_at.slice(0, 10)}</code>
              </a>
            ))}
        </>
      )}
      <p>
        <a href={links.GitHub + "?tab=repositories"}>
          {t("Public repositories", "Repositórios públicos")} ↗
        </a>{" "}
        ·{" "}
        <a href={links.GitHub + "#js-contribution-activity"}>
          {t("Contributions", "Contribuições")} ↗
        </a>
      </p>
    </>
  );
}
function App() {
  const [pt, toggle] = useState(false),
    [open, menu] = useState(false),
    [active, mark] = useState("home"),
    [filter, choose] =
      useState<keyof ReturnType<typeof content>["projectFilters"]>("all");
  const t = locale(pt),
    { nav, skills, projects, labs, focus, intro, title, projectFilters } =
      content(pt);
  useEffect(() => {
    document.documentElement.lang = pt ? "pt-BR" : "en";
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", intro);
  }, [pt, title, intro]);
  useEffect(() => {
    function spy() {
      mark(
        Array.from(document.querySelectorAll("main>section"))
          .filter((e) => e.getBoundingClientRect().top < 155)
          .pop()?.id || "home",
      );
    }
    window.addEventListener("scroll", spy);
    return () => window.removeEventListener("scroll", spy);
  }, []);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") menu(false);
        }}
      >
        <div className="wrap">
          <a className="logo" href="#home" onClick={() => menu(false)}>
            <img src="./am.svg" alt="" />
            Arthur Moreira
          </a>
          <nav className={open ? "open" : ""}>
            {Object.entries(nav).map(([id, label]) => (
              <a
                key={id}
                aria-current={active === id ? "location" : undefined}
                href={"#" + id}
                onClick={() => menu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="lang"
            aria-label={pt ? "English" : "Português"}
            onClick={() => toggle(!pt)}
          >
            <Globe />
            {pt ? "PT" : "EN"}⌄
          </button>
          <a className="contact" href="#contact" onClick={() => menu(false)}>
            {t("Contact", "Contato")}
            <ArrowUpRight />
          </a>
          <button
            aria-expanded={open}
            aria-label="Menu"
            className="menu"
            onClick={() => menu(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section id="home">
          <div className="hero">
            <div className="copy">
              <div className="eyebrow">
                <i /> CONNECTED SYSTEMS
              </div>
              <h1>
                Arthur Moreira<span>.</span>
              </h1>
              <h2 className="role">{focus}</h2>
              <p>{intro}</p>
              <div className="buttons">
                <a className="primary" href="#projects">
                  {t("View projects", "Ver projetos")}
                  <ArrowRight />
                </a>
                <a href="#contact">
                  <Mail />
                  {t("Get in touch", "Contato")}
                </a>
                <a href={links.GitHub}>
                  <svg viewBox="0 0 19 19" width="19" height="19" aria-hidden>
                    <image
                      href="./github.svg"
                      width="19"
                      height="19"
                      style={{ filter: "invert(1)" }}
                    />
                  </svg>
                  GitHub
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <Earth />
          </div>
          <div className="pair">
            <Terminal pt={pt} key={String(pt)} />
            <Topology pt={pt} />
          </div>
        </section>
        <section id="about">
          <code>01 / {nav.about}</code>
          <h2>{t("Professional profile", "Perfil profissional")}</h2>
          <p>
            {t(
              "I study Computer Networks at SENAI and work at Space – Technology & Innovation. I’m fluent in English and take an analytical approach to troubleshooting, using network and system diagnostics to isolate the source of a problem.",
              "Estudo Redes de Computadores no SENAI e atuo na Space – Technology & Innovation. Tenho inglês fluente e um perfil analítico, com facilidade para diagnosticar problemas técnicos e isolar falhas em redes e sistemas.",
            )}
          </p>
          <p>
            {t(
              "I’m preparing for the Cisco CCNA exam and building my career around network engineering and cybersecurity. My long-term goal is to work as a data center network engineer.",
              "Estou me preparando para o exame Cisco CCNA e direcionando minha carreira para Engenharia de Redes e Cibersegurança. Meu objetivo de longo prazo é atuar como Engenheiro de Redes de Data Centers.",
            )}
          </p>
        </section>
        <section id="skills">
          <code>02 / {nav.skills}</code>
          <h2>{t("Technical expertise", "Competências técnicas")}</h2>
          {skills.map(([name, ...list], i) => {
            const Icon = [Network, Shield, Server, Cloud, Code][i];
            return (
              <details key={i} open={i < 2}>
                <summary>
                  <Icon
                    color={
                      ["#60a5fa", "#fb7185", "#22d3ee", "#bd8cff", "#4ade80"][i]
                    }
                  />{" "}
                  {name}
                  <Plus />
                </summary>
                {list.map(
                  (l, j) =>
                    l && (
                      <p key={j}>
                        <strong>
                          {
                            [
                              t("Practiced", "Prática"),
                              t("Developing", "Em desenvolvimento"),
                              t("Interests", "Interesses"),
                            ][j]
                          }
                        </strong>{" "}
                        — {l}
                      </p>
                    ),
                )}
              </details>
            );
          })}
          <h3>{t("Technology stack", "Tecnologias")}</h3>
          <div className="stack">
            {Object.entries({
              [t("Systems", "Sistemas")]: ["Ubuntu", "Windows11", "KaliLinux"],
              Cloud: ["Azure", "AzureSQLDatabase"],
              [t("Development", "Desenvolvimento")]: [
                "Python",
                "TypeScript",
                "Git",
              ],
            }).map(([name, items]) => (
              <div key={name}>
                <code>{name}</code>
                {items.map((item) => (
                  <div key={item}>
                    <img
                      loading="lazy"
                      alt=""
                      src={"./" + item.toLowerCase() + ".svg"}
                    />
                    {item
                      .replace("11", "")
                      .replace("SQLDatabase", " SQL")
                      .replace("KaliLinux", "Kali Linux")}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section id="projects">
          <code>03 / {nav.projects}</code>
          <h2>{t("Featured projects", "Projetos em destaque")}</h2>
          <div className="filters">
            {(
              Object.keys(projectFilters) as (keyof typeof projectFilters)[]
            ).map((category) => (
              <button
                key={category}
                aria-pressed={category === filter}
                onClick={() => choose(category)}
              >
                {projectFilters[category]}
              </button>
            ))}
          </div>
          {projects
            .filter(([, , category]) => filter === "all" || filter === category)
            .map(([name, slug, , tech, text]) => (
              <div className="project" key={slug}>
                <a href={links.GitHub + "/" + slug}>
                  {name} <ArrowUpRight />
                </a>
                <div>
                  <code>{tech}</code>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          <p>
            <a href="#labs">
              {t(
                "Explore networking, infrastructure and Azure labs",
                "Ver laboratórios de redes, infraestrutura e Azure",
              )}{" "}
              ↗
            </a>
          </p>
          <Activity pt={pt} />
        </section>
        <section id="labs">
          <code>04 / SENAI</code>
          <h2>
            {t(
              "Networking & infrastructure labs",
              "Laboratórios de redes e infraestrutura",
            )}
          </h2>
          {labs.map(([title, path, body], i) => (
            <details key={i} open={!i}>
              <summary>
                <code>0{i + 1}</code>
                {title}
                <Plus />
              </summary>
              <div className="diagram">
                {path.split(" / ").map((n, j) => (
                  <span key={n}>
                    {j > 0 && " ── "}
                    <code>{n}</code>
                  </span>
                ))}
              </div>
              <p>{body}</p>
            </details>
          ))}
        </section>
        <section id="experience">
          <code>05 / {nav.experience}</code>
          <h2>{t("Professional experience", "Experiência profissional")}</h2>
          <a className="space" href={links.Space}>
            Space – Technology & Innovation <ArrowUpRight />
          </a>
          <p>
            {t(
              "I work at Space, a technology company focused on web development, software, AI and digital solutions.",
              "Atuo na Space, empresa de tecnologia com foco em desenvolvimento web, software, IA e soluções digitais.",
            )}
          </p>
          <h3>
            {t(
              "Education & certification preparation",
              "Formação e preparação para certificação",
            )}
          </h3>
          <div className="row">
            SENAI ·{" "}
            {t(
              "Computer Networks Technician",
              "Técnico em Redes de Computadores",
            )}
            <code>{t("In progress", "Em formação")}</code>
          </div>
          <div className="row">
            Cisco CCNA<code>{t("Exam preparation", "Em preparação")}</code>
          </div>
        </section>
        <section id="contact">
          <code>06 / {t("Contact", "Contato")}</code>
          <h2>{t("Let’s connect.", "Vamos conversar.")}</h2>
          <div className="buttons">
            {Object.entries(links).map(([name, url]) => (
              <a key={name} href={url}>
                {name}
                <ArrowUpRight />
              </a>
            ))}
            <a className="whatsapp" href={whatsapp.url}>
              <img src="./whatsapp.svg" alt="" width="18" height="18" />
              WhatsApp <span>{whatsapp.number}</span>
            </a>
            <a href="#home" aria-label={nav.home}>
              <ArrowUp />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
