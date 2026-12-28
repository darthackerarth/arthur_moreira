export const links = {
  GitHub: "https://github.com/darthackerarth",
  LinkedIn: "https://www.linkedin.com/in/arthur-moreira-99abb43b9/",
  Space: "https://spacetechn.com",
};
export const locale = (pt: boolean) => (en: string, br: string) =>
  pt ? br : en;
export function content(pt: boolean) {
  const t = locale(pt);
  return {
    nav: {
      home: t("Home", "Início"),
      about: t("About", "Sobre"),
      skills: t("Expertise", "Competências"),
      projects: t("Projects", "Projetos"),
      labs: t("Lab notes", "Laboratórios"),
      experience: t("Experience", "Experiência"),
    },
    skills: [
      [
        t("Network Engineering", "Engenharia de Redes"),
        "Cisco IOS · Packet Tracer · Switching · Routing · " +
          t(
            "Structured cabling · Troubleshooting",
            "Cabeamento estruturado · Diagnóstico",
          ),
        "TCP/IP · OSI · IPv4 · Subnetting · VLANs · DHCP · DNS",
        t(
          "Wireless networking · Network monitoring",
          "Redes sem fio · Monitoramento de redes",
        ),
      ],
      [
        t("Systems Administration", "Administração de Sistemas"),
        "Linux · Windows Server · Active Directory · Group Policy · " +
          t("Permissions", "Permissões"),
        t(
          "Virtualization · Service administration",
          "Virtualização · Administração de serviços",
        ),
        t("Infrastructure automation", "Automação de infraestrutura"),
      ],
      [
        t("Cybersecurity", "Cibersegurança"),
        t(
          "Web access control studies in Python",
          "Estudos de controle de acesso web em Python",
        ),
        t(
          "Network, infrastructure and web security · Vulnerability assessment · Hardening",
          "Segurança de redes, infraestrutura e aplicações web · Avaliação de vulnerabilidades · Hardening",
        ) + " · Nmap · Kali Linux",
        "Ethical Hacking · " + t("Penetration testing", "Testes de intrusão"),
      ],
      [
        t("Cloud Computing", "Computação em Nuvem"),
        "Microsoft Azure · Virtual Networks · Subnets · VMs · Azure SQL · Blob Storage · App Service · Azure Functions",
        t("Application delivery", "Implantação de aplicações"),
        t("Cloud architecture", "Arquitetura de nuvem"),
      ],
      [
        t("Data Center Infrastructure", "Infraestrutura de Data Center"),
        t("Access racks · Cabling", "Racks de acesso · Cabeamento"),
        t("Servers · Virtualization", "Servidores · Virtualização"),
        t(
          "Network infrastructure · Availability · Monitoring · Spine–leaf architecture",
          "Infraestrutura de redes · Disponibilidade · Monitoramento · Arquitetura spine–leaf",
        ),
      ],
      [
        t("Software Development", "Desenvolvimento de Software"),
        "Python · Git · GitHub · " +
          t(
            "Web development · CLI tools",
            "Desenvolvimento web · Ferramentas CLI",
          ),
        "APIs · Scripting · " + t("Automation", "Automação"),
        t("Systems integration", "Integração de sistemas"),
      ],
    ],
    labs: [
      [
        t(
          "Rebuilding the SENAI network lab",
          "Reconstrução do laboratório de redes do SENAI",
        ),
        "Rack / Keystone / LAN",
        t(
          "To make each workstation’s link traceable, I installed horizontal cabling and keystone jacks, labeled the cables and organized the access rack. The labels connect a physical outlet to its termination in the rack.",
          "Para identificar o enlace de cada estação, instalei cabeamento horizontal e conectores keystone, etiquetei os cabos e organizei o rack de acesso. As etiquetas relacionam a tomada física à terminação no rack.",
        ),
      ],
      [
        t("Cisco connectivity", "Conectividade Cisco"),
        "Console / IOS / Switch / Router",
        t(
          "I used the console to configure routers and switches and practiced equipment recovery. Console access lets me inspect configuration even when IP connectivity is down.",
          "Usei o console para configurar roteadores e switches e pratiquei recuperação de equipamentos. O console permite conferir a configuração mesmo sem conectividade IP.",
        ),
      ],
      [
        "Windows Server",
        "LAN / SMB / File Server",
        t(
          "I configured network services and shared folders on Windows Server. Managing file permissions separately from share access helped me distinguish reachability from authorization.",
          "Configurei serviços de rede e pastas compartilhadas no Windows Server. Gerenciar permissões de arquivos separadamente do acesso ao compartilhamento ajudou a distinguir conectividade de autorização.",
        ),
      ],
      [
        "Active Directory",
        "AD DS / GPO / " + t("Users", "Usuários"),
        t(
          "I implemented a domain, administered users and configured password policies. Group Policy centralizes rules that would otherwise need local administration.",
          "Implementei um domínio, administrei usuários e configurei políticas de senha. As políticas de grupo centralizam regras que exigiriam administração local.",
        ),
      ],
      [
        t("Azure care portal", "Portal assistencial no Azure"),
        "App Service / Functions / SQL + Blob",
        t(
          "For an academic elder care portal, I worked with a VNet, subnets and a Windows VM. The design separates application hosting, event processing, relational records and object storage.",
          "Em um portal acadêmico para uma instituição de idosos, trabalhei com VNet, sub-redes e uma VM Windows. O desenho separa hospedagem, processamento de eventos, registros relacionais e armazenamento de objetos.",
        ),
      ],
      [
        t("Secure web hosting", "Hospedagem web segura"),
        "Linux / Ubuntu Server / Web",
        t(
          "I deployed web applications, configured services and remote access, and practiced server hardening. A key design question was which services visitors need and which should remain administrative.",
          "Hospedei aplicações web, configurei serviços e acesso remoto e pratiquei hardening. Uma questão central foi separar os serviços necessários aos visitantes dos recursos administrativos.",
        ),
      ],
    ],
    projects: [
      [
        "DarthRecon",
        "darthrecon",
        "Python",
        t(
          "Scattered web findings are hard to review. This early Python proof of concept groups observations for manual review. The repository includes the initial implementation and documentation.",
          "Dados dispersos dificultam a revisão de aplicações web. Esta prova de conceito em Python organiza observações para análise manual. O repositório inclui implementação inicial e documentação.",
        ),
      ],
      [
        "IDORTrooper",
        "idortrooper",
        "Python · CLI",
        t(
          "Comparing access decisions requires consistent evidence. This offline CLI reads previously captured requests and responses. V1 documents a standard-library implementation without live HTTP traffic.",
          "Comparar decisões de acesso exige evidências consistentes. A CLI offline lê requisições e respostas já registradas. A V1 documenta uma implementação com a biblioteca padrão, sem tráfego HTTP ao vivo.",
        ),
      ],
      [
        "Beluga Moldes e Utilidades",
        "beluga-moldes-utilidades",
        "Next.js · TypeScript · Tailwind CSS",
        t(
          "To make an industrial product range easier to explore, the site combines a filterable sample catalog with six statically generated product pages and local photography.",
          "Para facilitar a busca de produtos industriais, o site reúne catálogo demonstrativo com filtros, seis páginas estáticas de produto e fotografias locais.",
        ),
      ],
    ],
  };
}
