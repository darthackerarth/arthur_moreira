export const links = {
  GitHub: "https://github.com/darthackerarth",
  LinkedIn: "https://www.linkedin.com/in/arthur-moreira-99abb43b9/",
  Space: "https://spacetechn.com",
};
export const whatsapp = {
  number: "+55 (11) 94808-1905",
  url: "https://wa.me/5511948081905",
};

export const locale = (pt: boolean) => (en: string, br: string) =>
  pt ? br : en;
export function content(pt: boolean) {
  const t = locale(pt);
  const focus = t(
    "Network Engineering | Cybersecurity | IT Infrastructure",
    "Engenharia de Redes | Cibersegurança | Infraestrutura de TI",
  );
  const intro = t(
    "Computer Networks student at SENAI with hands-on experience in enterprise networking, cybersecurity, systems administration and Microsoft Azure.",
    "Estudante de Redes de Computadores no SENAI, com experiência prática em redes corporativas, cibersegurança, administração de sistemas e Microsoft Azure.",
  );
  return {
    focus,
    intro,
    title: `Arthur Moreira — ${focus}`,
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
        t(
          "Enterprise network infrastructure, routing and switching with Cisco IOS and Packet Tracer, VLAN segmentation, structured cabling and troubleshooting.",
          "Infraestrutura de redes corporativas, roteamento e comutação com Cisco IOS e Packet Tracer, segmentação com VLANs, cabeamento estruturado e diagnóstico de redes.",
        ),
        t(
          "Network architecture and security, TCP/IP, OSI model, IPv4 addressing, subnetting, CIDR and VLSM.",
          "Arquitetura e segurança de redes, TCP/IP, modelo OSI, endereçamento IPv4, subnetting, CIDR e VLSM.",
        ),
      ],
      [
        t("Cybersecurity", "Cibersegurança"),
        t(
          "Network, infrastructure and web application security. Vulnerability assessment and system hardening with Linux, Kali Linux and Nmap.",
          "Segurança de redes, infraestrutura e aplicações web. Análise de vulnerabilidades e hardening de sistemas com Linux, Kali Linux e Nmap.",
        ),
        t(
          "Ethical hacking and penetration testing studies, including reconnaissance, enumeration and web access control.",
          "Estudos de ethical hacking e testes de intrusão, incluindo reconhecimento, enumeração e controle de acesso web.",
        ),
      ],
      [
        t(
          "IT Infrastructure & Data Centers",
          "Infraestrutura de TI e Data Centers",
        ),
        t(
          "Linux and Windows Server administration, Active Directory, Group Policy, DNS, DHCP, virtualization and network services.",
          "Administração de Linux e Windows Server, Active Directory, políticas de grupo, DNS, DHCP, virtualização e serviços de rede.",
        ),
        null,
        t(
          "Data center networks as a long-term specialization, with an interest in spine–leaf architecture, redundancy and monitoring.",
          "Redes de data centers como especialização futura, com interesse em arquitetura spine–leaf, redundância e monitoramento.",
        ),
      ],
      [
        t("Cloud Computing", "Computação em Nuvem"),
        t(
          "Microsoft Azure labs with Virtual Networks, subnets and Virtual Machines. Application architecture using Azure App Service, Functions, SQL Database and Blob Storage.",
          "Laboratórios no Microsoft Azure com Virtual Networks, sub-redes e Virtual Machines. Arquitetura de aplicações com Azure App Service, Functions, SQL Database e Blob Storage.",
        ),
        t(
          "Cloud infrastructure and security, with attention to network segmentation and service access.",
          "Infraestrutura e segurança em nuvem, com atenção à segmentação de redes e ao acesso a serviços.",
        ),
      ],
      [
        t(
          "Software Development & Automation",
          "Desenvolvimento de Software e Automação",
        ),
        t(
          "Web applications, Python security tools and process automation with scripts, APIs and Git.",
          "Aplicações web, ferramentas de segurança em Python e automação de processos com scripts, APIs e Git.",
        ),
        t(
          "Requirements gathering, programming logic and IoT with Arduino and C++.",
          "Levantamento de requisitos, lógica de programação e IoT com Arduino e C++.",
        ),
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
    projectFilters: {
      all: t("All", "Todos"),
      security: t("Cybersecurity", "Cibersegurança"),
      web: "Web",
    },
    projects: [
      [
        "DarthRecon",
        "darthrecon",
        "security",
        "Python",
        t(
          "Python research project that automates web reconnaissance and organizes URLs and parameters for manual review during security assessments.",
          "Projeto de pesquisa em Python que automatiza o reconhecimento de aplicações web e organiza URLs e parâmetros para revisão manual em avaliações de segurança.",
        ),
      ],
      [
        "IDORTrooper",
        "idortrooper",
        "security",
        "Python · CLI",
        t(
          "Offline Python CLI that compares previously captured HTTP requests and responses to flag potential object-level authorization issues (IDOR/BOLA) for manual review.",
          "CLI offline em Python que compara requisições e respostas HTTP já capturadas para sinalizar possíveis falhas de autorização em nível de objeto (IDOR/BOLA) para revisão manual.",
        ),
      ],
      [
        "Beluga Moldes e Utilidades",
        "beluga-moldes-utilidades",
        "web",
        "Next.js · TypeScript · Tailwind CSS",
        t(
          "Next.js site for industrial products, with a filterable demonstration catalog, six statically generated product pages and locally stored photography.",
          "Site em Next.js para produtos industriais, com catálogo demonstrativo filtrável, seis páginas de produto geradas estaticamente e fotografias armazenadas no projeto.",
        ),
      ],
    ],
  };
}
