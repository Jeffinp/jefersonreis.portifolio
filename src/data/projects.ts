import type { Project, ProjectCategory } from '@/types'

/**
 * Todos os projetos do portfólio - Apenas programação (Web, Mobile, Systems)
 * Migrados do portfolio antigo com transformações de tipo completas
 */

export const projects: Project[] = [
  // ==========================================
  // EDTECH — UNIAGENDA (WEB + API + MOBILE)
  // ==========================================

  {
    id: 'uniagenda-web',
    slug: 'uniagenda-web',
    title: 'UniAgenda — Plataforma Web',
    description:
      'Plataforma acadêmica de eventos e calendário com controle de acesso por papel (aluno, responsável, coordenador e admin) — React 19 em produção',
    longDescription:
      'O UniAgenda é a plataforma web que centraliza a agenda acadêmica de uma instituição de ensino: coordenadores publicam eventos por turma, alunos e responsáveis acompanham tudo em um calendário único, e a coordenação administra instituições, turmas e vínculos sem precisar de acesso ao banco.\n\nO frontend é uma SPA React 19 com react-router-dom 7 e SCSS, publicada na Vercel em agendauni.com.br. O controle de acesso é feito em duas camadas de rota: PrivateRoute (sessão válida) e RoleRoute (papel + vínculo com a turma), garantindo que um responsável só enxergue a turma em que está vinculado enquanto o coordenador vê todas.\n\nO painel administrativo cobre a operação inteira do cliente em três abas hierárquicas — instituições (com upload de logo), turmas e coordenações — mais CRUD de usuários com TanStack Table, reset de senha por token de uso único e gate global que força a troca de senha no primeiro login. Toda a comunicação passa por módulos de API por recurso, com refresh automático de sessão via cookie httpOnly e sessão deslizante de 30 dias. Fluxos críticos são cobertos por testes E2E em Playwright.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 3,
    role: 'Desenvolvedor Full Stack',
    thumbnail: {
      url: '/assets/images/projects/web/project-uniagenda/login.webp',
      alt: 'UniAgenda — Tela de login da plataforma web',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-uniagenda/login.webp',
        alt: 'Tela de login da plataforma web do UniAgenda',
      },
    ],
    tags: [
      { id: 'react19', label: 'React 19', color: 'bg-blue-500' },
      { id: 'javascript', label: 'JavaScript', color: 'bg-yellow-500' },
      { id: 'sass', label: 'SCSS', color: 'bg-pink-600' },
      { id: 'playwright', label: 'Playwright', color: 'bg-emerald-600' },
      { id: 'vercel', label: 'Vercel', color: 'bg-black' },
    ],
    technologies: [
      'React 19',
      'react-router-dom 7',
      'SCSS / Sass',
      'TanStack Table',
      'date-fns',
      'SweetAlert2',
      'Playwright (E2E)',
      'Jest + React Testing Library',
      'Vercel',
    ],
    liveUrl: 'https://agendauni.com.br',
    teamSize: 1,
    endDate: '2026',
    challenges: [
      'Autorização em duas camadas no roteamento (sessão + papel + vínculo com a turma) para que responsável, aluno e coordenador vejam recortes distintos do mesmo calendário',
      'Sessão de 30 dias com refresh deslizante transparente via cookie httpOnly, sem expor token em storage',
      'Gate global de troca de senha obrigatória no primeiro acesso sem quebrar o fluxo de rotas privadas',
      'Substituição completa dos mocks locais (JSON + Supabase) pela API própria em .NET sem regressão de telas',
      'Painel admin hierárquico (instituições → turmas → coordenações) operável pelo cliente sem acesso ao banco',
    ],
    results: [
      'Plataforma em produção no domínio agendauni.com.br servindo alunos, responsáveis e coordenadores',
      'Painel administrativo completo: usuários, instituições, turmas, coordenações e reset de senha por token',
      'Controle de acesso por papel e por vínculo de turma validado por testes E2E em Playwright',
      'Zero dados mockados: 100% das telas consumindo a API própria',
    ],
  },

  {
    id: 'uniagenda-api',
    slug: 'uniagenda-api',
    title: 'UniAgenda — API .NET',
    description:
      'API REST em .NET 10 com Clean Architecture, JWT RS256 + Argon2id, audit log em JSONB e deploy pull-based em VPS',
    longDescription:
      'Backend que sustenta todo o ecossistema UniAgenda (web e mobile): uma API REST em C# / .NET 10 organizada em Clean Architecture (Domain → Application → Infrastructure → API), com o domínio puro, sem dependência de EF Core ou ASP.NET.\n\nA autenticação usa JWT RS256 com hash de senha em Argon2id e refresh token em cookie httpOnly, com rate limit no login e revogação de tokens na troca de senha. As regras de negócio cobrem instituições, usuários, turmas e o grafo de vínculos entre eles (aluno, responsável, coordenador, aluno-responsável), com permissões avaliadas por turma. Eventos têm relação M:N com turmas, estados individuais por usuário (visto no calendário, destaque visto, lembrar depois) e regras de visibilidade filtradas pelo papel de quem consulta.\n\nO painel administrativo é servido por endpoints /admin/* protegidos por policy, com audit log automático gravado em JSONB por um SaveChangesInterceptor do EF Core — nenhuma escrita escapa da auditoria. A persistência é PostgreSQL 16, com migrations aplicadas no startup.\n\nA infraestrutura roda em VPS Ubuntu com hardening (UFW, fail2ban, SSH sem root, unattended-upgrades), Nginx como reverse proxy e TLS Let’s Encrypt renovado automaticamente. O deploy é pull-based: GitHub Actions publica a imagem no GHCR e o Watchtower atualiza o container na VPS, sem expor credenciais de servidor no CI. A suíte tem testes unitários e de integração com Testcontainers subindo Postgres real.',
    category: 'system',
    status: 'in-progress',
    featured: true,
    order: 4,
    role: 'Arquiteto e Desenvolvedor Backend',
    images: [],
    tags: [
      { id: 'dotnet', label: '.NET 10', color: 'bg-violet-700' },
      { id: 'csharp', label: 'C#', color: 'bg-purple-700' },
      { id: 'postgresql', label: 'PostgreSQL 16', color: 'bg-blue-700' },
      { id: 'docker', label: 'Docker', color: 'bg-cyan-700' },
      {
        id: 'clean-arch',
        label: 'Clean Architecture',
        color: 'bg-emerald-600',
      },
    ],
    technologies: [
      'C# / .NET 10',
      'Entity Framework Core 10',
      'PostgreSQL 16',
      'JWT RS256 + Argon2id',
      'Docker + Compose',
      'Nginx + Let’s Encrypt',
      'GitHub Actions + GHCR + Watchtower',
      'Testcontainers',
      'ClosedXML',
    ],
    teamSize: 1,
    endDate: '2026',
    challenges: [
      'Modelar o grafo de vínculos (aluno, responsável, coordenador, aluno-responsável) com permissões avaliadas por turma sem espalhar regra de acesso pelos controllers',
      'Autenticação com JWT RS256 + Argon2id e refresh token httpOnly resistente a diferenças entre dev (http) e produção (https)',
      'Audit log automático e à prova de esquecimento, via SaveChangesInterceptor do EF Core gravando o diff em JSONB',
      'Eventos M:N com turmas mantendo estados individuais por usuário e visibilidade filtrada por papel',
      'Deploy pull-based com Watchtower para atualizar a VPS sem entregar credenciais de servidor ao CI',
      'Importação de turmas e usuários por planilha Excel (ClosedXML) com validação antes da persistência',
    ],
    results: [
      'API em produção em api.agendauni.com.br atendendo o app web e o mobile',
      'Clean Architecture com domínio puro e mais de 145 testes unitários, além de integração com Testcontainers',
      'Auditoria completa de escritas em JSONB, sem depender de disciplina do desenvolvedor',
      'Pipeline CI/CD automatizado: GitHub Actions → GHCR → Watchtower, com TLS renovado automaticamente',
      'Infraestrutura endurecida (UFW, fail2ban, SSH sem root, swap, rotação de logs) documentada por ADRs',
    ],
  },

  {
    id: 'uniagenda-mobile',
    slug: 'uniagenda-mobile',
    title: 'UniAgenda — App Mobile',
    description:
      'App iOS e Android em Expo SDK 57 com as 19 telas da plataforma, JWT em secure storage e push FCM com deep link',
    longDescription:
      'Aplicativo mobile do UniAgenda para iOS e Android, construído em Expo SDK 57 com React Native 0.86, React 19 e TypeScript, usando expo-router com grupos de rota que espelham os mesmos guards de papel do web.\n\nO app porta as 19 telas da plataforma — incluindo o painel administrativo — adaptando a interação para mobile: o que no web é tabela vira lista de cards em FlatList. A camada de API é compartilhada em espírito com o frontend web (mesmos contratos, mesmo fluxo de refresh de JWT), e a identidade visual do web foi transposta de SCSS para StyleSheet.\n\nA segurança de sessão segue uma regra rígida: o token JWT vive apenas em expo-secure-store (keychain/keystore), nunca em AsyncStorage — este fica restrito a cache de leitura não sensível com carimbo de data. As notificações push usam @react-native-firebase/messaging com token FCM real nas duas plataformas, registrado no backend, e cada notificação carrega deep link que abre direto o evento correspondente. A distribuição é feita por EAS Build/Submit, com development build própria (push no Android não funciona no Expo Go desde o SDK 53).',
    category: 'mobile',
    status: 'in-progress',
    featured: true,
    order: 5,
    role: 'Desenvolvedor Mobile',
    liveUrl:
      'https://play.google.com/store/apps/details?id=br.com.agendauni.app',
    thumbnail: {
      url: '/assets/images/projects/mobile/project-uniagenda-mobile/lista.webp',
      alt: 'UniAgenda — Lista de eventos no app mobile',
    },
    images: [
      {
        url: '/assets/images/projects/mobile/project-uniagenda-mobile/lista.webp',
        alt: 'Lista de eventos agrupados por data',
      },
      {
        url: '/assets/images/projects/mobile/project-uniagenda-mobile/calendario.webp',
        alt: 'Calendário mensal com dias que têm eventos destacados',
      },
      {
        url: '/assets/images/projects/mobile/project-uniagenda-mobile/calendario-inclinado.webp',
        alt: 'Calendário de outubro com marcadores por categoria',
      },
      {
        url: '/assets/images/projects/mobile/project-uniagenda-mobile/evento.webp',
        alt: 'Detalhe dos eventos do dia com opção de marcar como visto',
      },
    ],
    tags: [
      { id: 'react-native', label: 'React Native', color: 'bg-blue-500' },
      { id: 'expo', label: 'Expo SDK 57', color: 'bg-gray-800' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'firebase', label: 'FCM Push', color: 'bg-yellow-500' },
      { id: 'eas', label: 'EAS Build', color: 'bg-indigo-600' },
    ],
    technologies: [
      'Expo SDK 57',
      'React Native 0.86',
      'React 19',
      'TypeScript',
      'expo-router',
      'expo-secure-store',
      '@react-native-firebase/messaging',
      'EAS Build / Submit',
      'Jest + Testing Library',
    ],
    teamSize: 1,
    endDate: '2026',
    challenges: [
      'Portar 19 telas do web para mobile preservando os guards de papel, trocando tabelas por listas de cards sem perder densidade de informação',
      'Guardar o JWT exclusivamente em expo-secure-store (keychain/keystore) e restringir AsyncStorage a cache de leitura não sensível',
      'Push FCM com token real nas duas plataformas, exigindo development build própria (Expo Go não recebe push no Android desde o SDK 53)',
      'Deep link a partir da notificação abrindo direto o evento correspondente dentro do grupo de rota certo',
      'Manter a identidade visual do web ao migrar de SCSS para StyleSheet',
    ],
    results: [
      'App único para iOS e Android cobrindo todas as telas da plataforma, incluindo o admin',
      'Sessão segura com JWT em secure storage e refresh automático compartilhando os contratos da API',
      'Push notifications com deep link entregues via Firebase Cloud Messaging nas duas plataformas',
      'Distribuição automatizada por EAS Build/Submit com perfis de development, preview e produção',
    ],
  },

  // ==========================================
  // CLIENT PRODUCT — NFC
  // ==========================================

  {
    id: 'tag-social-nfc',
    slug: 'tag-social-nfc',
    title: 'Tag Social NFC',
    description:
      'Ecossistema completo para gravação e gestão de tags NFC com perfis sociais — app Flutter, API NestJS e painel admin Next.js',
    longDescription:
      'Produto SaaS desenvolvido para o cliente Marcelo Guimarães, composto por três camadas integradas: um aplicativo mobile cross-platform (Flutter) que permite ao usuário configurar seus links de redes sociais e gravá-los em tags NFC físicas por aproximação; uma API backend serverless (NestJS + Firebase Functions) responsável pelas regras de negócio, ativação de tags e geração de métricas; e um painel administrativo web (Next.js + Tailwind + Recharts) para gestão de usuários, controle de códigos/tags emitidos e visualização de estatísticas.\n\nA solução usa NDEF, o padrão universal de NFC, permitindo que qualquer smartphone Android ou iOS leia os dados sem instalar app adicional. O módulo de Códigos garante que apenas clientes pagantes ativem suas tags, tornando o sistema pronto para comercialização.',
    category: 'mobile',
    status: 'completed',
    featured: true,
    order: 17,
    client: 'Marcelo Guimarães',
    role: 'Arquiteto e Desenvolvedor Full Stack',
    thumbnail: {
      url: '/assets/images/projects/mobile/project-nfc-social/main.avif',
      alt: 'Tag Social NFC — App e Painel Administrativo',
    },
    images: [
      {
        url: '/assets/images/projects/mobile/project-nfc-social/main.avif',
        alt: 'Tela principal do app Flutter',
      },
      {
        url: '/assets/images/projects/mobile/project-nfc-social/nfc-write.avif',
        alt: 'Interface de gravação da tag NFC por aproximação',
      },
    ],
    tags: [
      { id: 'flutter', label: 'Flutter', color: 'bg-blue-500' },
      { id: 'nestjs', label: 'NestJS', color: 'bg-red-600' },
      { id: 'firebase', label: 'Firebase', color: 'bg-yellow-500' },
      { id: 'nextjs', label: 'Next.js', color: 'bg-black' },
      { id: 'nfc', label: 'NFC / NDEF', color: 'bg-emerald-600' },
    ],
    technologies: [
      'Flutter',
      'Dart',
      'NestJS',
      'TypeScript',
      'Firebase (Firestore, Auth, Functions)',
      'Next.js',
      'Tailwind CSS',
      'Recharts',
      'NFC Manager (NDEF)',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Compatibilidade NFC cross-platform: suporte confiável a Android e iOS com patching customizado do nfc_manager para tags virgens/vazias',
      'Arquitetura serverless com Firebase Functions — escalabilidade sem gerenciamento de servidor',
      'Modelo de ativação por código: garantir que apenas clientes pagantes ativem suas tags via CodesModule na API',
      'Sincronização em tempo real entre app mobile, API e painel admin usando Firestore como fonte única de verdade',
    ],
    results: [
      'App Flutter compilado para Android e iOS a partir de um único código-fonte',
      'API NestJS serverless com módulos de Auth, Users, Codes e Stats',
      'Painel admin web com gráficos interativos (Recharts) e gestão completa de tags',
      'Produto pronto para comercialização com controle de ativação por código',
    ],
  },
  // ==========================================
  // FEATURED WEB PROJECTS
  // ==========================================

  {
    id: 'rezerve-barber',
    slug: 'rezerve-barber',
    title: 'Rezerve Barber',
    description:
      'Sistema completo de agendamento omnichannel para barbearias via WhatsApp',
    longDescription:
      'Sistema de agendamento omnichannel que transformou a gestão de barbearias, integrando WhatsApp, pagamentos e gestão financeira completa.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 20,
    images: [],
    tags: [
      { id: 'php', label: 'PHP', color: 'bg-indigo-600' },
      { id: 'mysql', label: 'MySQL', color: 'bg-blue-600' },
      { id: 'n8n', label: 'n8n', color: 'bg-emerald-600' },
      { id: 'whatsapp-api', label: 'WhatsApp API', color: 'bg-green-500' },
      { id: 'rest-api', label: 'REST API', color: 'bg-violet-600' },
    ],
    technologies: [
      'PHP',
      'MySQL',
      'n8n',
      'Evolution API (WhatsApp)',
      'REST API',
      'Mercado Pago',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Integração omnichannel via WhatsApp com fluxos conversacionais',
      'Sistema transacional de agendamentos com validações',
      'Gestão financeira com carteira, comissões e saques',
    ],
    results: [
      'APIs REST com validações e transações para agendamentos',
      'Workflows n8n (Dinâmico, Otimizado e Enterprise)',
      'Banco completo com agenda, carteira financeira e planos',
    ],
  },

  {
    id: 'assistente-vendas-ia',
    slug: 'assistente-vendas-ia',
    title: 'Assistente de Vendas com IA',
    description: 'CRM com IA conversacional via WhatsApp para transportadora',
    longDescription:
      'Sistema CRM completo com integração WhatsApp e IA conversacional (GPT-4.1) para atendimento 24/7, qualificação de leads e cotações automatizadas.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 15,
    thumbnail: {
      url: '/assets/images/projects/web/project-assistente-vendas-ia/main.avif',
      alt: 'Assistente de Vendas com IA',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-assistente-vendas-ia/main.avif',
        alt: 'Assistente de Vendas com IA',
      },
    ],
    tags: [
      { id: 'fastapi', label: 'FastAPI', color: 'bg-green-600' },
      { id: 'python', label: 'Python', color: 'bg-blue-700' },
      { id: 'nextjs', label: 'Next.js', color: 'bg-black' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'openai', label: 'OpenAI', color: 'bg-purple-700' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-600' },
    ],
    technologies: [
      'FastAPI',
      'Python 3.11+',
      'PostgreSQL 16+',
      'OpenAI (GPT-4.1)',
      'Next.js 15.4+',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Docker',
    ],
    teamSize: 1,
    challenges: [
      'Backend assíncrono com FastAPI e SQLAlchemy 2.0',
      'Integração com WhatsApp via Z-API',
      'IA conversacional com GPT-4.1 para atendimento automatizado',
      'Dashboard em tempo real com métricas e análises',
    ],
    results: [
      'Sistema CRM completo com integração WhatsApp e IA',
      'Automação de atendimento 24/7 com qualificação de leads',
      'Processamento inteligente de cotações de transporte',
      'Sistema escalável e seguro em ambiente cloud',
    ],
  },

  {
    id: 'itamir-gestao-juridica',
    slug: 'itamir-gestao-juridica',
    title: 'Juristask',
    description: 'Sistema SaaS de gestão jurídica multi-tenant',
    longDescription:
      'Plataforma SaaS completa para gestão de escritórios de advocacia com arquitetura multi-tenant, módulos de processos, financeiro, documentos e integrações.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 16,
    thumbnail: {
      url: '/assets/images/projects/web/project-gestao-juridica/main.avif',
      alt: 'Juristask',
    },
    images: [],
    tags: [
      { id: 'react19', label: 'React 19', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-700' },
      { id: 'fastapi', label: 'FastAPI', color: 'bg-green-600' },
      { id: 'postgresql', label: 'PostgreSQL 15', color: 'bg-blue-600' },
      { id: 'docker', label: 'Docker', color: 'bg-cyan-700' },
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'FastAPI',
      'PostgreSQL 15',
      'Stripe',
      'Tailwind CSS 4',
      'Docker',
      'Google Calendar API',
    ],
    teamSize: 1,
    githubUrl: 'https://github.com/Jeffinp/juristask',
    challenges: [
      'Arquitetura multi-tenant com isolamento total entre clientes',
      'Backend robusto com 40+ endpoints REST e RBAC',
      'Banco de dados com 25+ tabelas e migrações Alembic',
      'Frontend com 60+ componentes reutilizáveis',
    ],
    results: [
      'Sistema SaaS pronto para produção, altamente personalizável',
      'Isolamento total de dados entre clientes',
      'Interface moderna, intuitiva e responsiva',
      'Automação de tarefas jurídicas e financeiras',
    ],
  },

  {
    id: 'flyserv-drones',
    slug: 'flyserv-drones',
    title: 'FlyServ Drones',
    description: 'Site corporativo para empresa de serviços com drones',
    longDescription:
      'Website profissional para empresa de serviços com drones, apresentando portfólio, serviços e casos de sucesso com design moderno e animações.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 19,
    thumbnail: {
      url: '/assets/images/projects/web/project-flyserv/main.avif',
      alt: 'FlyServ Drones',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-flyserv/services.avif',
        alt: 'Serviços',
      },
      {
        url: '/assets/images/projects/web/project-flyserv/contact.avif',
        alt: 'Contato',
      },
    ],
    tags: [
      { id: 'react19', label: 'React 19', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'tailwind', label: 'Tailwind CSS', color: 'bg-sky-500' },
      { id: 'framer', label: 'Framer Motion', color: 'bg-purple-600' },
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Tailwind CSS 4.0',
      'Framer Motion',
      'React Router DOM',
    ],
    liveUrl: 'https://flyservdrones.com.br/',
    client: 'FlyServ Drones',
    teamSize: 1,
  },

  {
    id: 'lexcheck',
    slug: 'lexcheck',
    title: 'LexCheck',
    description: 'Plataforma de análise e verificação de citações jurídicas',
    longDescription:
      'Sistema para verificação automatizada de citações legais em documentos jurídicos, com integração LexML e geração de relatórios profissionais.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 21,
    thumbnail: {
      url: '/assets/images/projects/web/project-lexcheck/main.avif',
      alt: 'LexCheck',
    },
    images: [],
    tags: [
      { id: 'fastapi', label: 'FastAPI', color: 'bg-green-600' },
      { id: 'python', label: 'Python', color: 'bg-blue-700' },
      { id: 'pdf', label: 'PDF/Excel', color: 'bg-violet-600' },
    ],
    technologies: [
      'FastAPI',
      'Python',
      'Jinja2',
      'PyPDF2',
      'ReportLab',
      'OpenPyXL',
      'SQLite',
    ],
    githubUrl: 'https://github.com/Jeffinp/LexCheck',
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Detecção e normalização de citações jurídicas',
      'Integração com LexML',
      'Geração de relatórios executivos (PDF e Excel)',
    ],
    results: [
      'Redução significativa no tempo de revisão documental',
      'Relatórios profissionais com rastreabilidade',
      'Execução 100% local (conforme LGPD)',
    ],
  },

  // ==========================================
  // OTHER WEB PROJECTS
  // ==========================================

  {
    id: 'portfolio',
    slug: 'portfolio',
    title: 'Portfolio Pessoal',
    description:
      'Portfolio pessoal com Next.js 16.2, React 19.2, TypeScript 6 e arquitetura de componentes moderna',
    longDescription:
      'Portfolio moderno construído com stack atual: Next.js 16.2 (App Router), React 19.2, TypeScript 6 e Tailwind CSS v4. O projeto utiliza next-intl para internacionalização (PT/EN), Radix UI para primitives acessíveis, Framer Motion para animações, Embla Carousel para componentes interativos, validação com React Hook Form + Zod e organização de estilos com tailwind-merge e class-variance-authority.',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-portfolio/main.avif',
      alt: 'Portfolio Pessoal',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-portfolio/skills.avif',
        alt: 'Habilidades',
      },
    ],
    tags: [
      { id: 'nextjs', label: 'Next.js 16.2', color: 'bg-blue-600' },
      { id: 'react', label: 'React 19.2', color: 'bg-cyan-600' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-700' },
      { id: 'tailwind', label: 'Tailwind CSS 4', color: 'bg-sky-500' },
      { id: 'i18n', label: 'i18n', color: 'bg-emerald-600' },
    ],
    technologies: [
      'Next.js 16.2',
      'React 19.2',
      'TypeScript 6',
      'Tailwind CSS 4',
      'next-intl 4',
      'Radix UI',
      'Framer Motion',
      'Embla Carousel',
      'React Hook Form',
      'Zod',
    ],
    liveUrl: 'https://jefersonreis.dev/',
    githubUrl: 'https://github.com/Jeffinp/jefersonreis.portifolio',
    teamSize: 1,
  },

  {
    id: 'ricardodias',
    slug: 'ricardodias',
    title: 'Ricardo Dias',
    description: 'Website para professor de artes',
    category: 'web',
    status: 'completed',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-ricardo-dias/main.avif',
      alt: 'Ricardo Dias',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'Framer Motion', 'TypeScript'],
    liveUrl: 'https://www.ricardodiasdesenhos.com/',
    teamSize: 1,
  },

  {
    id: 'leve-saude-web',
    slug: 'leve-saude-web',
    title: 'Leve Saúde Web',
    description: 'Website institucional para empresa de saúde',
    category: 'web',
    status: 'completed',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-leve-saude-web/main.avif',
      alt: 'Leve Saúde Web',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'tailwind', label: 'TailwindCSS', color: 'bg-purple-500' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'Framer Motion', 'TypeScript'],
    liveUrl: 'https://test-web-leve-saude.vercel.app/',
    githubUrl: 'https://github.com/Jeffinp/test-web-leve-saude',
    teamSize: 1,
  },

  {
    id: 'meushop',
    slug: 'meushop',
    title: 'MeuShop',
    description: 'Plataforma de e-commerce',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-meushop/main.avif',
      alt: 'MeuShop',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
    teamSize: 1,
  },

  {
    id: 'organizadorweb',
    slug: 'organizadorweb',
    title: 'TaskFlow',
    description: 'Sistema de gestão de tarefas',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-organizador/main.avif',
      alt: 'TaskFlow',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
    teamSize: 1,
  },

  {
    id: 'sistema-solar-3d',
    slug: 'sistema-solar-3d',
    title: 'AstroVerse',
    description: 'Sistema Solar 3D interativo com Three.js',
    category: 'web',
    status: 'completed',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-sistema-solar/main.avif',
      alt: 'AstroVerse',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'threejs', label: 'Three.js', color: 'bg-purple-600' },
    ],
    technologies: ['React', 'Three.js', 'TailwindCSS'],
    liveUrl: 'https://jefersonreis.dev/3d',
    githubUrl: 'https://github.com/Jeffinp/sistema-solar-3d',
    teamSize: 1,
  },

  {
    id: 'menu-interativo',
    slug: 'menu-interativo',
    title: 'DynamicMenu',
    description: 'Sistema de cardápio digital interativo',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-menu-interativo/main.avif',
      alt: 'DynamicMenu',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
    teamSize: 1,
  },

  {
    id: 'chatbot',
    slug: 'chatbot',
    title: 'SmartChat',
    description: 'Chatbot inteligente para atendimento',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-chatbot/main.avif',
      alt: 'SmartChat',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
    teamSize: 1,
  },

  {
    id: 'jogo-plataforma',
    slug: 'jogo-plataforma',
    title: 'PixelJump',
    description: 'Jogo de plataforma 2D web',
    category: 'web',
    status: 'in-progress',
    featured: false,
    thumbnail: {
      url: '/assets/images/projects/web/project-jogo-plataforma/main.avif',
      alt: 'PixelJump',
    },
    images: [],
    tags: [
      { id: 'react', label: 'React', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
    ],
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
    teamSize: 1,
  },

  // ==========================================
  // MOBILE PROJECTS
  // ==========================================

  {
    id: 'stashy',
    slug: 'stashy',
    title: 'Stashy',
    description: 'Super app de gestão financeira pessoal',
    longDescription:
      'Aplicativo de gestão financeira com backend NestJS, PostgreSQL e frontend React Native. Inclui dashboard, gestão de gastos e planejamento futuro para IA e Open Banking.',
    category: 'mobile',
    status: 'in-progress',
    featured: true,
    order: 22,
    thumbnail: {
      url: '/assets/images/projects/mobile/project-stashy/main.avif',
      alt: 'Stashy',
    },
    images: [],
    tags: [
      { id: 'react-native', label: 'React Native', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'nestjs', label: 'NestJS', color: 'bg-red-600' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
    ],
    technologies: [
      'React Native',
      'Expo SDK 53',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'Supabase',
    ],
    teamSize: 1,
    challenges: [
      'Arquitetura escalável em monorepo',
      'Autenticação segura com JWT e biometria',
      'Dashboard financeiro com visualizações interativas',
      'Integração com Supabase',
    ],
    results: [
      'Backend NestJS completo com autenticação e CRUD',
      'App mobile com login, registro e dashboard',
      'Arquitetura modular e escalável',
      'Design system moderno com tema claro/escuro',
    ],
  },

  {
    id: 'leve-saude-mobile',
    slug: 'leve-saude-mobile',
    title: 'Leve Saúde Mobile',
    description: 'App mobile de gestão de saúde',
    longDescription:
      'Aplicativo mobile desenvolvido com React Native para gestão de informações de saúde, com navegação intuitiva e design moderno.',
    category: 'mobile',
    status: 'completed',
    featured: true,
    order: 23,
    thumbnail: {
      url: '/assets/images/projects/mobile/project-leve-saude-mobile/main.avif',
      alt: 'Leve Saúde Mobile',
    },
    images: [],
    tags: [
      { id: 'react-native', label: 'React Native', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'expo', label: 'Expo', color: 'bg-gray-800' },
    ],
    technologies: [
      'React Native',
      'TypeScript',
      'Expo',
      'Styled Components',
      'React Navigation',
    ],
    githubUrl: 'https://github.com/Jeffinp/test-mobile-leve-saude',
    teamSize: 1,
    endDate: '2024-10',
    startDate: '2024-08',
    challenges: [
      'Navegação intuitiva entre telas',
      'Persistência de dados local',
      'Design responsivo para múltiplos dispositivos',
    ],
    results: [
      'App funcional com navegação fluida',
      'Interface moderna e intuitiva',
      'Performance otimizada',
    ],
  },

  // ==========================================
  // SAAS GLOBAL — ORKA IoT
  // ==========================================

  {
    id: 'orka-iot',
    slug: 'orka-iot',
    title: 'Orka — Plataforma SaaS IoT',
    description:
      'Plataforma SaaS global de monitoramento e controle de sensores IoT em tempo real — Go, Angular 21 e TimescaleDB',
    longDescription:
      'O Orka é uma plataforma SaaS de alto desempenho para controle e monitoramento de hardwares IoT. Recebe milhões de pontos de telemetria em tempo real (pH, temperatura, ORP) via MQTT, e permite que usuários enviem comandos de calibração e alterem parâmetros de sensores remotamente a partir de qualquer lugar do mundo. Atende ativamente o Brasil, Estados Unidos e países hispânicos, com arquitetura Multi-tenant que isola completamente os dados por empresa.\n\nO backend em Go implementa execução síncrona sobre MQTT com channels correlacionados (req_id + timeout), padrão Unit of Work sobre GORM para transações atômicas, Sentinel Errors com domínio, código e tradução automática, e TimescaleDB com hypertables para compressão e agregação on-the-fly de séries temporais.\n\nO frontend Angular 21 usa o padrão Slice/Updater/Store com Signals para reatividade de granulação fina, Feature-Sliced Design, withRequestStatus() reutilizável e Silent Refresh com cookies HttpOnly para sessão resiliente.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 7,
    role: 'Arquiteto e Desenvolvedor Full Stack',
    thumbnail: {
      url: '/assets/images/projects/web/project-orka/main.avif',
      alt: 'Orka — Dashboard SaaS IoT',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-orka/main.avif',
        alt: 'Dashboard principal com mapa de equipamentos',
      },
      {
        url: '/assets/images/projects/web/project-orka/realtime.avif',
        alt: 'Monitoramento de séries temporais em tempo real',
      },
      {
        url: '/assets/images/projects/web/project-orka/calibration.avif',
        alt: 'Interface de calibração remota de sensores',
      },
      {
        url: '/assets/images/projects/web/project-orka/devices.avif',
        alt: 'Gestão de dispositivos com heartbeat e status global',
      },
    ],
    tags: [
      { id: 'golang', label: 'Go', color: 'bg-cyan-600' },
      { id: 'angular', label: 'Angular 21', color: 'bg-red-600' },
      { id: 'timescaledb', label: 'TimescaleDB', color: 'bg-orange-500' },
      { id: 'mqtt', label: 'MQTT', color: 'bg-purple-600' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
    ],
    technologies: [
      'Go 1.25',
      'Gin',
      'PostgreSQL',
      'TimescaleDB',
      'GORM',
      'MQTT (Eclipse Paho)',
      'JWT / RBAC',
      'Angular 21',
      'NgRx Signals',
      'Tailwind CSS v4',
      'Leaflet',
      'Highcharts',
      'Zod',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Execução síncrona sobre MQTT: correlacionar req_id + Go channels para aguardar resposta de hardware físico com timeout via context.Context',
      'Processamento massivo de séries temporais: TimescaleDB hypertables com compressão automática e time_bucket para relatórios on-the-fly',
      'Multi-tenancy global: isolamento rigoroso por company_id e RBAC (Operator / Manager / Administrator) para dados de clientes em BR, US e países hispânicos',
      'Resiliência de sessão no frontend: Silent Refresh com tokens em memória e refresh_token em cookie HttpOnly evitando quedas em telas críticas',
    ],
    results: [
      'Backend Go com arquitetura Handler → Service → Repository e padrão Unit of Work para transações atômicas automáticas',
      'Sentinel Errors com domínio, código e tradução automática — API consistente para frontends globais',
      'Padrão Slice/Updater/Store com Angular Signals: DOM atualizado cirurgicamente sem boilerplate NgRx tradicional',
      'Sistema multi-tenant e timezone-aware em produção servindo Brasil, EUA e América Latina',
    ],
  },

  // ==========================================
  // HEALTH-TECH — CAREMATCH
  // ==========================================

  {
    id: 'carematch',
    slug: 'carematch',
    title: 'CareMatch — Plataforma Health-Tech',
    description:
      'Plataforma de saúde domiciliar conectando pacientes a profissionais — backend .NET 10, app Expo/React Native, gateway realtime em Rust, PostGIS e PIX (Asaas)',
    longDescription:
      'Como CTO e co-fundador, desenho a arquitetura e lidero a engenharia da CareMatch — plataforma que conecta pacientes a cuidadores, técnicos de enfermagem e enfermeiros para atendimento domiciliar, com todo profissional verificado (identidade, antecedentes e registro no conselho) antes de atender.\n\nBackend (.NET 10 / ASP.NET Core): Clean Architecture em C# com Entity Framework Core 10 sobre PostgreSQL 18 + PostGIS 3.6. MediatR para o pipeline de casos de uso, FluentValidation e autenticação JWT (access curto + refresh) com Argon2id e blacklist em Redis. Domínios de agendamentos/plantões (12h–48h), preço dinâmico multifator, pagamentos, chat, moderação, compliance e auditoria.\n\nGateway realtime em Rust: o chat e a presença usam um microserviço próprio em Rust (axum/tokio) que cuida só do transporte WebSocket (validação de JWT, grupos em memória e fan-out via Redis), enquanto o .NET mantém persistência, moderação e ACL. A ponte é feita por canais Redis (o .NET publica em rt:{group}, o gateway entrega ao grupo), derrubando drasticamente o consumo de RAM por conexão e eliminando pausas de GC sob pico.\n\nApp Mobile (Expo SDK 56 / React Native 0.85 / React 19): Expo Router com rotas tipadas, Zustand com persistência seletiva, tokens apenas em expo-secure-store, pagamento PIX via QR Code e chat em tempo real. Cobre onboarding com 2FA e KYC, busca geoespacial de profissionais, agendamento de plantões com preview de preço, painel do profissional e avaliações bidirecionais.\n\nIntegrações: Asaas (PIX com cobrança, split de comissão e DICT), Didit (KYC), InfoSimples (antecedentes + verificação de registro nos conselhos), Twilio Verify (OTP), Evolution API (WhatsApp self-hosted), Expo Push e SendGrid. Observabilidade com Prometheus e Sentry, deploy dockerizado em VPS.',
    category: 'mobile',
    status: 'in-progress',
    featured: true,
    order: 1,
    role: 'CTO & Co-Founder',
    client: 'CareMatch',
    liveUrl: 'https://www.carematch.com.br/',
    thumbnail: {
      url: '/assets/images/projects/mobile/project-carematch/app-login.webp',
      alt: 'CareMatch — Tela de login do app mobile',
    },
    images: [
      {
        url: '/assets/images/projects/mobile/project-carematch/app-login.webp',
        alt: 'Tela de login do app CareMatch',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-user-type.webp',
        alt: 'Seleção de perfil — paciente ou profissional',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-onboarding.webp',
        alt: 'Onboarding com verificação de identidade',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-identity-verified.webp',
        alt: 'Identidade verificada via KYC',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-shifts-pricing.webp',
        alt: 'Seleção de plantões e preço dinâmico',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-pro-home.webp',
        alt: 'Home do profissional com plantões e ganhos',
      },
      {
        url: '/assets/images/projects/mobile/project-carematch/app-pro-profile.webp',
        alt: 'Perfil do profissional na CareMatch',
      },
    ],
    tags: [
      { id: 'dotnet', label: '.NET 10', color: 'bg-violet-700' },
      { id: 'react-native', label: 'React Native', color: 'bg-blue-500' },
      { id: 'rust', label: 'Rust (realtime)', color: 'bg-orange-700' },
      { id: 'postgis', label: 'PostGIS', color: 'bg-emerald-600' },
      { id: 'asaas-pix', label: 'PIX (Asaas)', color: 'bg-teal-600' },
    ],
    technologies: [
      '.NET 10 / ASP.NET Core',
      'C#',
      'Entity Framework Core 10',
      'PostgreSQL 18 + PostGIS 3.6',
      'MediatR',
      'FluentValidation',
      'Redis',
      'Rust (axum / tokio)',
      'Expo SDK 56',
      'React Native 0.85',
      'React 19',
      'TypeScript',
      'Zustand',
      'Asaas (PIX)',
      'Didit (KYC)',
      'InfoSimples',
      'Twilio Verify',
      'Evolution API (WhatsApp)',
      'Docker',
    ],
    teamSize: 2,
    startDate: '2025-09',
    challenges: [
      'Migração do backend de NestJS para Clean Architecture em .NET 10, preservando PostgreSQL/PostGIS e o ecossistema de integrações com forte cobertura de testes (xUnit + Testcontainers)',
      'Gateway realtime próprio em Rust (axum/tokio) como strangler fig: transporte WebSocket isolado com fan-out via Redis, derrubando a RAM por conexão e eliminando pausas de GC sob pico numa VPS única',
      'Preço dinâmico multifator + split de PIX: cálculo por turno/feriado/complexidade/deslocamento, com repasse automático ao profissional e retenção de comissão via Asaas DICT',
      'Compliance multi-conselho: verificação de registro em múltiplos conselhos (CFM, COREN, CRP...) e photo gate com período de carência resolvido por claim no JWT — sem round-trip ao banco',
    ],
    results: [
      'Plataforma em produção (carematch.com.br) com app iOS/Android, atendendo agendamentos reais com pagamento PIX e profissionais verificados',
      'Chat e presença em tempo real sobre gateway Rust com consumo de memória por conexão muito menor que a stack anterior',
      'Pagamentos PIX com split automático de comissão e reconhecimento de receita auditável por status de atendimento',
      'Onboarding com KYC, antecedentes e verificação de conselho automatizados, com foto obrigatória e moderação de chat',
    ],
  },

  // ==========================================
  // HEALTH-TECH — CAREMATCH WEB (LANDING)
  // ==========================================

  {
    id: 'carematch-web',
    slug: 'carematch-web',
    title: 'CareMatch Web',
    description:
      'Landing institucional da CareMatch — Next.js 16, React 19, Tailwind v4, SEO com JSON-LD e GEO para motores de IA',
    longDescription:
      'Site institucional da CareMatch, construído como vitrine do produto e porta de entrada para download do app. Como CTO, defini a stack e o padrão de SEO/conteúdo.\n\nDesenvolvido com Next.js 16 (App Router) e React 19, estilizado com Tailwind CSS v4 (configuração CSS-first com @theme tokens) e componentes shadcn/ui. Inclui páginas para pacientes e profissionais, tarifas transparentes (plantões de 12h a 48h, comissão e taxa operacional explícitas), FAQ, segurança/compliance e termos.\n\nO diferencial é a camada de descoberta: SEO estruturado com JSON-LD (Organization, WebSite, FAQPage, Service, MobileApplication) e GEO (Generative Engine Optimization) — robots com allowlist explícito para crawlers de IA (GPTBot, ClaudeBot, Perplexity-Bot) e um llms.txt curado, tornando o site citável por assistentes de IA além da indexação tradicional do Google. Dark mode via next-themes, acessibilidade (foco visível, prefers-reduced-motion) e deploy contínuo na Vercel.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 5,
    role: 'CTO & Co-Founder',
    client: 'CareMatch',
    liveUrl: 'https://www.carematch.com.br/',
    thumbnail: {
      url: '/assets/images/projects/web/project-carematch-web/og-image.png',
      alt: 'CareMatch Web — Landing institucional',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-carematch-web/og-image.png',
        alt: 'Landing institucional da CareMatch',
      },
    ],
    tags: [
      { id: 'nextjs', label: 'Next.js 16', color: 'bg-black' },
      { id: 'react', label: 'React 19', color: 'bg-blue-500' },
      { id: 'tailwind', label: 'Tailwind CSS 4', color: 'bg-cyan-500' },
      { id: 'seo', label: 'SEO / JSON-LD', color: 'bg-green-600' },
      { id: 'geo', label: 'GEO (IA)', color: 'bg-purple-600' },
    ],
    technologies: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'shadcn/ui',
      'React Hook Form + Zod',
      'Three.js / React Three Fiber',
      'Vercel',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'SEO estruturado com JSON-LD completo (Organization, WebSite, FAQPage, Service, MobileApplication)',
      'GEO para motores de IA: robots com allowlist de crawlers (GPTBot, ClaudeBot, Perplexity-Bot) e llms.txt curado',
      'Transição para Tailwind CSS v4 (CSS-first com @theme tokens) recompondo componentes shadcn/ui',
      'Tarifas e políticas alinhadas ao contrato real do produto (cancelamento, comissão e taxa operacional transparentes)',
    ],
    results: [
      'Landing responsiva e acessível com dark mode e deploy contínuo na Vercel',
      'Site citável por assistentes de IA além da indexação tradicional do Google',
      'Páginas dedicadas para pacientes e profissionais com pricing transparente',
      'Core Web Vitals otimizados com imagens AVIF/WebP e carregamento sob demanda do 3D',
    ],
  },

  // ==========================================
  // HEALTH-TECH — CAREMATCH ADMIN (PAINEL)
  // ==========================================

  {
    id: 'carematch-admin',
    slug: 'carematch-admin',
    title: 'CareMatch Admin',
    description:
      'Painel administrativo da CareMatch para aprovação de profissionais e compliance — React 19, Refine 5, Ant Design 6 e Vite',
    longDescription:
      'Painel administrativo interno da CareMatch, usado pela operação para aprovar profissionais, revisar documentos e gerir compliance. Como CTO, defini a arquitetura e o contrato de dados com o backend.\n\nSPA construída com React 19 + Vite e Refine 5 (framework headless de admin) sobre Ant Design 6, com TanStack Query (via Refine) e um dataProvider customizado em Axios que consome a API administrativa do backend .NET (/api/v1/admin) com autenticação JWT.\n\nO núcleo é a aprovação de profissionais com validação dinâmica: o botão de aprovar só habilita quando não há documentos rejeitados, há documento de identidade (RG ou CNH) e existe registro profissional para as especialidades que o exigem — com tooltip explicando exatamente o que falta. O modal de detalhes faz refetch automático após aprovar/rejeitar cada documento, com loading por item. Inclui ainda dashboard de KPIs (usuários, profissionais, aprovações pendentes, distribuição iOS/Android), gestão de registry-checks (Didit/InfoSimples) e auditoria.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 14,
    role: 'CTO & Co-Founder',
    client: 'CareMatch',
    thumbnail: {
      url: '/assets/images/projects/web/project-carematch-admin/dashboard.webp',
      alt: 'CareMatch Admin — Dashboard operacional',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-carematch-admin/dashboard.webp',
        alt: 'Dashboard operacional com KPIs, aprovações pendentes e status da plataforma',
      },
    ],
    tags: [
      { id: 'react', label: 'React 19', color: 'bg-blue-500' },
      { id: 'refine', label: 'Refine 5', color: 'bg-indigo-600' },
      { id: 'antd', label: 'Ant Design 6', color: 'bg-red-500' },
      { id: 'vite', label: 'Vite', color: 'bg-purple-600' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-700' },
    ],
    technologies: [
      'React 19',
      'Vite',
      'Refine 5',
      'Ant Design 6',
      'TanStack Query',
      'Axios',
      'React Router 7',
      'Recharts',
      'TypeScript',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Validação dinâmica de aprovação: regras compostas (sem documentos rejeitados + identidade + registro por especialidade) com tooltip explicando o bloqueio',
      'Modal de detalhes com refetch automático e loading por documento após cada aprovação/rejeição',
      'dataProvider customizado em Refine mapeando o contrato REST do backend .NET com tipagem estrita',
      'Gestão de compliance: registry-checks (Didit/InfoSimples) e auditoria com revisão manual em lote',
    ],
    results: [
      'Aprovação de profissionais em minutos com validação automática, eliminando erros manuais',
      'Dashboard de KPIs operacionais e financeiros com reconhecimento de receita correto',
      'Fluxo de revisão de documentos fluido, sem reabrir modais',
      'Painel tipado fim-a-fim, resiliente a mudanças de shape da API',
    ],
  },

  // ==========================================
  // INSTITUCIONAL — ÁGATA MARTINS ADVOCACIA
  // ==========================================

  {
    id: 'agata-martins-advocacia',
    slug: 'agata-martins-advocacia',
    title: 'Ágata Martins Advocacia',
    description:
      'Website institucional de alta performance para escritório jurídico — Next.js 15, React 19, Design System customizado e foco em conversão',
    longDescription:
      'Website institucional moderno para o escritório Ágata Martins Advocacia, com forte atuação em Direito de Família e Cível. Construído do zero com Next.js 15.5 (App Router) e React 19, aproveitando React Server Components e geração estática para entregar HTML puro ao Google antes da hidratação.\n\nA identidade visual foi desenhada em torno de Marsala (#692046) e Dourado (#D4AF37), transmitindo seriedade e prestígio, com um Design System baseado em Design Tokens (variáveis CSS) que permite rebrand alterando um único arquivo.\n\nO compilador SWC remove console.logs em produção e minimiza cirurgicamente o bundle JS, acelerando o First Contentful Paint. Imagens são processadas em tempo real pelo Sharp para WebP/AVIF adaptado ao dispositivo do visitante.\n\nHeader sticky com dropdown de especialidades e CTAs estratégicos para WhatsApp, FAQ expandível e scroll suave em formato de funil guiam o usuário até a conversão. Integração com Google Analytics e Facebook SDK prepara o site para campanhas de tráfego pago com rastreamento completo de cliques e abandonos.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 18,
    client: 'Ágata Martins',
    role: 'Desenvolvedor Full Stack e Designer',
    liveUrl: 'https://agatamartins.adv.br',
    thumbnail: {
      url: '/assets/images/projects/web/project-agata/divorcio.webp',
      alt: 'Ágata Martins Advocacia — Página de divórcio extrajudicial',
    },
    images: [
      {
        url: '/assets/images/projects/web/project-agata/divorcio.webp',
        alt: 'Página de divórcio extrajudicial online',
      },
      {
        url: '/assets/images/projects/web/project-agata/home.webp',
        alt: 'Home do site institucional da Ágata Martins Advocacia',
      },
    ],
    tags: [
      { id: 'nextjs', label: 'Next.js 15', color: 'bg-black' },
      { id: 'react', label: 'React 19', color: 'bg-blue-500' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'tailwind', label: 'Tailwind CSS 4', color: 'bg-cyan-500' },
      { id: 'seo', label: 'SEO / Core Web Vitals', color: 'bg-green-600' },
    ],
    technologies: [
      'Next.js 15.5 (App Router)',
      'React 19 (RSC)',
      'TypeScript 5',
      'Tailwind CSS 4',
      'SWC Compiler',
      'Sharp (WebP/AVIF)',
      'Google Analytics',
      'Facebook SDK',
      'Lucide React',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Design System escalável com Design Tokens: variáveis CSS (--marsala, --gold) com paletas light/dark e sombras soft/medium/hard — rebrand em um único arquivo',
      'SEO formidável para nicho jurídico: App Router com layouts aninhados, Metadata API dedicada por página e geração estática para HTML puro ao crawler do Google',
      'Otimização extrema de bundle: SWC minifier com remoção automática de console.logs em produção, processamento de imagens via Sharp para WebP/AVIF adaptado ao dispositivo',
      'UX guiada a conversão: funil de leitura com scroll suave, header sticky com dropdowns de especialidades e CTAs estratégicos para WhatsApp',
    ],
    results: [
      'Core Web Vitals otimizados com geração estática e imagens processadas em tempo real pelo Sharp',
      'Design System em Design Tokens com identidade Marsala + Dourado — tipografia Serif para títulos e Sans-Serif para corpo',
      'Integração com Google Analytics e Facebook SDK preparando o site para campanhas de tráfego pago com rastreamento completo',
      'Layout mobile-first com botões clicáveis pelo polegar e foco estrito em fazer o escritório converter visitantes em clientes',
    ],
  },

  // ==========================================
  // EDTECH — STUDYFLOW / CONCURSANDO 360
  // ==========================================

  {
    id: 'studyflow',
    slug: 'studyflow',
    title: 'Concursando360',
    description:
      'Plataforma B2C de gestão de estudos em monorepo — NestJS 11, Next.js 16, React Native (Expo 54), Docker e VPS',
    longDescription:
      'O Concursando360 é uma plataforma B2C completa de planejamento e gestão de estudos para concurseiros. O diferencial de engenharia é a estrutura em Monorepo: três aplicações independentes (backend, web e mobile) coexistem em um único repositório com padronização de código, deploy orquestrado e manutenção centralizada.\n\nO backend NestJS 11 utiliza PostgreSQL + TypeORM, autenticação JWT com hash Argon2 (vencedor do Password Hashing Competition, resistente a ataques GPU/ASIC), proteção com Helmet e Throttler contra força bruta, integração Stripe para assinaturas e Resend para emails transacionais.\n\nA plataforma web usa Next.js 16.1 com React 19.2 e Tailwind CSS v4, adotando React Server Components para enviar o mínimo de JavaScript ao navegador.\n\nO app mobile (React Native + Expo SDK 54) segue Feature-Sliced Design com domínios isolados (Cronograma, Estudos, etc.), Expo Router para file-based routing com deep-linking, expo-secure-store para tokens no cofre nativo do dispositivo, haptics, push notifications e monetização via Google Mobile Ads.\n\nA infraestrutura é totalmente dockerizada com scripts automatizados e deploy self-hosted em VPS Hostinger, eliminando dependência de PaaS caros e reduzindo custo operacional.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 10,
    role: 'Arquiteto e Desenvolvedor Full Stack',
    images: [],
    tags: [
      { id: 'nestjs', label: 'NestJS 11', color: 'bg-red-600' },
      { id: 'nextjs', label: 'Next.js 16', color: 'bg-black' },
      { id: 'react-native', label: 'React Native', color: 'bg-blue-500' },
      { id: 'docker', label: 'Docker', color: 'bg-blue-700' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-600' },
    ],
    technologies: [
      'NestJS 11',
      'TypeScript',
      'PostgreSQL',
      'TypeORM',
      'JWT / Argon2',
      'Helmet / Throttler',
      'Stripe (Subscriptions)',
      'Resend',
      'Next.js 16.1',
      'React 19.2',
      'Tailwind CSS v4',
      'React Native',
      'Expo SDK 54',
      'Expo Router',
      'Docker',
      'VPS (Hostinger)',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Monorepo com 3 aplicações independentes (backend, web, mobile) em um único repositório com padronização de código e deploy orquestrado',
      'Segurança avançada com Argon2 (resistente a GPU/ASIC), JWT de vida curta, Helmet e rate-limiting via Throttler contra força bruta',
      'Feature-Sliced Design no mobile: domínios isolados (Cronograma, Estudos) com UI, serviços e hooks colocalizados por feature',
      'Self-hosting dockerizado em VPS: eliminação de PaaS caros com scripts automatizados de build e deploy (docker-compose.prod.yml)',
    ],
    results: [
      'Backend NestJS 11 com arquitetura modular DI, monetização Stripe e emails transacionais via Resend',
      'Web Next.js 16 com React Server Components — mínimo de JS enviado ao navegador para performance máxima',
      'App React Native com Expo Router, secure-store nativo, haptics, push notifications e Google Mobile Ads',
      'Infraestrutura Docker completa com deploy self-hosted reduzindo custo operacional vs Vercel/Heroku',
    ],
  },

  // ==========================================
  // SYSTEMS ENGINEERING — STORMDB
  // ==========================================

  {
    id: 'stormdb',
    slug: 'stormdb',
    title: 'StormDB',
    description:
      'Banco de dados in-memory de alta performance escrito do zero em Rust — compatível com protocolo Redis (RESP2), 110k ops/s',
    longDescription:
      'O StormDB é um banco de dados in-memory construído do zero em Rust, 100% compatível com o protocolo Redis (RESP2). Clientes e bibliotecas do ecossistema Redis se conectam nativamente sem nenhuma adaptação.\n\nA arquitetura usa Cargo Workspaces com crates independentes: storage (engine de dados), protocol (parser Zero-Copy do RESP2), server (camada TCP + Tokio) e monitor/cli (clientes nativos de gerenciamento).\n\nA concorrência usa DashMap com sharding automático: leituras (GET) operam lock-free enquanto escritas (SET) bloqueiam apenas a fatia exata de memória acessada, alcançando ~110.000 ops/s em GET e ~30µs por PING. O parser Zero-Copy lê direto do buffer do socket TCP via Bytes sem alocar memória na Heap.\n\nPara durabilidade, implementei AOF (Append-Only File) com I/O assíncrono via Tokio e fsync controlado, permitindo crash recovery completo. A replicação Master-Slave usa Broadcast Stream assíncrono sobre TCP para read-scaling horizontal. O Pub/Sub em tempo real opera como message broker eficiente via canais multithread nativos do Rust.\n\nInclui TUI Dashboard integrado para monitoramento em tempo real via terminal e containerização Docker com docker-compose para cluster Master + Réplica em uma stormnet isolada.',
    category: 'system',
    status: 'completed',
    featured: true,
    order: 8,
    role: 'Criador e Engenheiro de Sistemas',
    images: [],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'tokio', label: 'Tokio', color: 'bg-purple-600' },
      { id: 'resp2', label: 'RESP2 / Redis', color: 'bg-red-600' },
      { id: 'dashmap', label: 'DashMap', color: 'bg-emerald-600' },
      { id: 'docker', label: 'Docker', color: 'bg-blue-700' },
    ],
    technologies: [
      'Rust',
      'Tokio (Async Runtime)',
      'DashMap (Lock-Free Sharding)',
      'RESP2 Protocol',
      'Zero-Copy Parser (Bytes)',
      'AOF (Append-Only File)',
      'Master-Slave Replication',
      'Pub/Sub (tokio-stream)',
      'TUI Dashboard',
      'Docker / docker-compose',
    ],
    githubUrl: 'https://github.com/Jeffinp/stormdb',
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Concorrência extrema: DashMap com sharding automático para leituras lock-free em milhares de conexões simultâneas, sem Mutex global',
      'Parser Zero-Copy do protocolo RESP2: leitura direta do buffer TCP via Bytes sem alocação na Heap, alcançando ~30µs por PING',
      'Durabilidade AOF: interceptação de operações mutáveis com escrita assíncrona em disco via Tokio e fsync controlado para crash recovery',
      'Replicação distribuída Master-Slave: Broadcast Stream assíncrono sobre TCP sincronizando mutações para todas as réplicas em tempo real',
    ],
    results: [
      'Benchmark de ~110.000 GET/s comprovando que as decisões de arquitetura eliminaram overhead e operam no limite do hardware',
      'Compatibilidade total com protocolo Redis — qualquer cliente Redis (redis-cli, ioredis, Jedis) se conecta nativamente',
      'Cargo Workspaces com crates isolados (storage, protocol, server, monitor, cli) para testabilidade e manutenção independente',
      'Cluster Docker com Master + Réplica em stormnet isolada subindo em um único comando',
    ],
  },

  // ==========================================
  // SYSTEMS ENGINEERING — KITSUNE (BARE-METAL OS)
  // ==========================================

  {
    id: 'kitsune',
    slug: 'kitsune',
    title: 'Kitsune — Sistema Operacional',
    description:
      'Sistema operacional x86_64 escrito do zero em Rust: do firmware ao desktop animado, com navegador HTTPS, apps em sandbox WebAssembly e mais de 3.000 testes',
    longDescription:
      'O Kitsune é um sistema operacional completo escrito do zero, sem uma linha emprestada de outro sistema. Sobe direto de BIOS ou UEFI para um desktop animado, em português e inglês, e fica em silêncio quando ninguém o usa: ocioso, o compositor dorme e a CPU fica livre. A imagem inteira, com 13 apps, tem cerca de 9 MB.\n\nO kernel tem scheduler preemptivo a 250 Hz, pilhas com página de guarda (uma thread que falha morre sozinha, sem derrubar a máquina), heap próprio e uma tela de erro que diz o que aconteceu em vez de travar. O sistema de arquivos, o OJFS v3, usa journal de metadados, dados copy-on-write, CRC32 e fsck a cada boot. A rede vai de virtio-net até TLS 1.3 com verificação de cadeia, nome e assinatura contra raízes embutidas, e o navegador só mostra "Conexão segura" quando essa verificação passa.\n\nO desktop tem compositor com rastreio de dano, fontes vetoriais, sombras, desfoque, áreas de trabalho, busca global e tema claro, escuro ou automático. Vêm na imagem Terminal, Editor, Arquivos, Imagens, Navegador (HTML, CSS, formulários, bloqueador de anúncios nativo), Tarefas, Ajustes e Calculadora. Apps WebAssembly rodam em sandbox com teto de memória, de instruções, de disco e permissões declaradas em manifesto.\n\nA engenharia é tratada como produto: a lógica pura vive em uma biblioteca no_std com forbid(unsafe_code), testada no host; todo bloco unsafe do kernel é justificado e imposto por lint; o que vem de fora (rede, disco, HTML, imagens, apps) passa por parsers com fuzzing; e BIOS e UEFI são conferidos pixel a pixel no QEMU a cada mudança de kernel. O projeto passou por uma auditoria completa de segurança e desempenho, com os achados corrigidos ou documentados.',
    category: 'system',
    status: 'in-progress',
    featured: true,
    order: 2,
    role: 'Criador e Engenheiro de Sistemas',
    thumbnail: {
      url: '/assets/images/projects/system/project-kitsune/desktop-escuro.webp',
      alt: 'Kitsune — Desktop escuro com terminal, calculadora e dock',
    },
    images: [
      {
        url: '/assets/images/projects/system/project-kitsune/demo.gif',
        alt: 'Demonstração do Kitsune em execução: barra de tarefas, editor, busca, calculadora e troca de tema',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/desktop-escuro.webp',
        alt: 'Desktop escuro com terminal, calculadora e dock',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/desktop-claro.webp',
        alt: 'Desktop no tema claro',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/apps.webp',
        alt: 'Lançador de apps organizado por categoria, com busca',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/busca.webp',
        alt: 'Busca global de apps, arquivos e contas (Ctrl+Espaço)',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/arquivos.webp',
        alt: 'Gerenciador de arquivos com barra lateral, pré-visualização e lixeira',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/navegador.webp',
        alt: 'Navegador próprio com HTTPS verificado',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/tarefas.webp',
        alt: 'Gerenciador de tarefas com CPU, memória, disco, rede e processos em tempo real',
      },
      {
        url: '/assets/images/projects/system/project-kitsune/ajustes.webp',
        alt: 'Ajustes de aparência, cor de destaque e notificações',
      },
    ],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'bare-metal', label: 'Bare-Metal x86_64', color: 'bg-red-700' },
      { id: 'wasm', label: 'WebAssembly', color: 'bg-purple-600' },
      { id: 'tls', label: 'TLS 1.3', color: 'bg-emerald-600' },
      { id: 'fuzzing', label: 'Fuzzing', color: 'bg-gray-700' },
    ],
    technologies: [
      'Rust (no_std)',
      'Assembly x86_64',
      'BIOS + UEFI',
      'QEMU',
      'WebAssembly (sandbox com WASI parcial)',
      'TLS 1.3 + X.509',
      'OJFS v3 (journal + copy-on-write)',
      'cargo-fuzz',
      'Compositor com damage tracking',
    ],
    githubUrl: 'https://github.com/Jeffinp/Kitsune',
    teamSize: 1,
    challenges: [
      'Scheduler preemptivo a 250 Hz com pilhas de guarda: estouro de pilha mata só a thread, sem triple fault nem tela preta',
      'Rede verificada de ponta a ponta: TLS 1.3 com cadeia, nome e assinatura checados contra 46 raízes embutidas, sem confiar em nada que não foi validado',
      'Sistema de arquivos persistente e íntegro: journal, copy-on-write, CRC32 e fsck a cada boot, sem formatar o disco após erro de leitura',
      'Plataforma de apps WebAssembly com sandbox: limites de memória, instruções, disco e arquivos, com permissões no manifesto',
      'Superfície hostil sob controle: parsers sem unsafe, com tetos explícitos e fuzzing para tudo que chega de fora',
      'Desktop fluido sem aceleração de GPU: compositor que desenha só o retângulo alterado e dorme quando nada muda',
    ],
    results: [
      'Boot de BIOS e UEFI até um desktop animado em português e inglês, em cerca de 4 s no QEMU sem KVM, numa imagem de ~9 MB com 13 apps',
      'Mais de 3.000 testes automatizados, fuzzing e 100% dos blocos unsafe do kernel justificados e verificados por lint',
      'Ocioso, o desktop usa 0% de CPU ocupada, com cerca de 2,2 MiB do heap de 64 MiB',
      'Auditoria completa de segurança e desempenho: testes subiram de 189 para mais de 3.000 hoje, unsafe sem justificativa foi de 100 para 0 e a latência tecla→captura caiu de ~11 ms para ~0,4 ms',
      'Código-fonte público para leitura no GitHub, com documentação de arquitetura, benchmarks reproduzíveis e modelo de segurança',
    ],
  },

  // ==========================================
  // LEGAL-TECH — TRIBUNA (SAAS DE PETIÇÕES COM IA)
  // ==========================================

  {
    id: 'tribuna',
    slug: 'tribuna',
    title: 'Tribuna',
    description:
      'SaaS jurídico que gera petições com IA em minutos — Next.js, FastAPI, OpenAI, Stripe e exportação DOCX pronta para protocolo',
    longDescription:
      'O Tribuna é um SaaS para escritórios de advocacia que automatiza a geração de petições com IA, do template à exportação em DOCX em segundos, liberando horas de trabalho repetitivo para o advogado focar em estratégia e clientes.\n\nO frontend Next.js entrega uma experiência dark/light com design system próprio, enquanto o backend FastAPI assíncrono orquestra a geração via OpenAI, gerenciamento de documentos, prazos e casos em um único painel. A persistência usa PostgreSQL com Redis para cache e filas, e tarefas pesadas (geração e renderização de documentos) são processadas de forma assíncrona com Celery.\n\nA monetização é feita via Stripe com assinaturas recorrentes. A plataforma cobre múltiplos tipos de petições, oferece painel do cliente e exporta o documento final em DOCX já formatado e pronto para protocolo — fechando o ciclo do advogado sem sair do sistema.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 9,
    role: 'Arquiteto e Desenvolvedor Full Stack',
    images: [],
    tags: [
      { id: 'nextjs', label: 'Next.js', color: 'bg-black' },
      { id: 'fastapi', label: 'FastAPI', color: 'bg-green-600' },
      { id: 'openai', label: 'OpenAI', color: 'bg-purple-700' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
      { id: 'stripe', label: 'Stripe', color: 'bg-indigo-600' },
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python 3.11',
      'PostgreSQL',
      'Redis',
      'Celery',
      'OpenAI',
      'Stripe',
    ],
    liveUrl: 'https://tribuna.legal/pt',
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Geração de petições com IA consistente o suficiente para uso jurídico real, a partir de templates parametrizados',
      'Backend assíncrono com FastAPI + Celery + Redis para processar geração e renderização de DOCX sem travar a requisição',
      'Exportação DOCX fiel à formatação forense, pronta para protocolo direto',
      'Assinaturas recorrentes com Stripe e controle de acesso por plano',
    ],
    results: [
      'Geração automática de múltiplos tipos de petições a partir de templates com IA',
      'Exportação DOCX formatada pronta para protocolo em segundos',
      'Backend assíncrono escalável (FastAPI + Celery + Redis) com PostgreSQL',
      'Monetização via Stripe com assinaturas recorrentes e painel do cliente',
    ],
  },

  // ==========================================
  // FINTECH/AUTOMATION — DJF ERP (FAMILY OFFICE)
  // ==========================================

  {
    id: 'djf-erp',
    slug: 'djf-erp',
    title: 'DJF ERP',
    description:
      'Automação financeira para Family Office — ingestão de corretoras, análise com agentes de IA (Gemini + Claude) e relatórios via Telegram',
    longDescription:
      'O DJF ERP é um sistema de automação financeira para Family Office que transforma extratos de corretoras em inteligência consolidada, com análise por IA e relatórios entregues via Telegram — sem planilha manual.\n\nO núcleo de dados é um PostgreSQL com schemas isolados (raw_data para ingestão bruta e analytics_views para visões analíticas), alimentado por um pipeline de ETL financeiro mensal. A orquestração usa 5 workflows n8n que cuidam de ingestão de CSVs, normalização, categorização e disparo de relatórios.\n\nA camada de inteligência combina 3 agentes de IA: um classificador (Gemini) que categoriza transações, um analista (Claude) que gera insights mensais e um reporter que entrega os relatórios. Toda a infraestrutura roda em Docker Compose, e a interface de consumo é um bot Telegram, mantendo o fluxo simples para o usuário final do Family Office.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 12,
    role: 'Arquiteto e Desenvolvedor',
    images: [],
    tags: [
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
      { id: 'n8n', label: 'n8n', color: 'bg-emerald-600' },
      { id: 'python', label: 'Python', color: 'bg-blue-700' },
      { id: 'gemini', label: 'Gemini', color: 'bg-sky-600' },
      { id: 'claude', label: 'Claude', color: 'bg-orange-600' },
    ],
    technologies: [
      'PostgreSQL 16',
      'n8n',
      'Python 3.11',
      'Docker Compose',
      'Gemini 2.5',
      'Claude Sonnet',
      'Telegram Bot API',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Pipeline de ETL financeiro mensal ingerindo CSVs de múltiplas corretoras com formatos heterogêneos',
      'Schemas isolados no PostgreSQL (raw_data vs analytics_views) separando dado bruto de visão analítica',
      'Orquestração de 3 agentes de IA (Gemini + Claude) para classificar transações e gerar insights',
      'Entrega de relatórios via bot Telegram mantendo a experiência simples para o Family Office',
    ],
    results: [
      'Automação completa do fluxo financeiro mensal, eliminando consolidação manual em planilha',
      '5 workflows n8n cobrindo ingestão, normalização, categorização e relatórios',
      'Análise por IA com classificação de transações e insights mensais',
      'Relatórios consolidados entregues automaticamente via Telegram',
    ],
  },

  // ==========================================
  // EDTECH — MENTORCURSOS (MULTI-MOODLE)
  // ==========================================

  {
    id: 'mentorcursos',
    slug: 'mentorcursos',
    title: 'MentorCursos',
    description:
      'Painel SaaS de gestão centralizada para múltiplas instâncias Moodle — Next.js, Supabase, PostgreSQL e integração com WhatsApp/e-mail',
    longDescription:
      'O MentorCursos é um SaaS para gestores educacionais que centraliza o controle de múltiplas instâncias Moodle em um único painel — alunos, cursos e certificados de várias plataformas vistos e geridos de um só lugar.\n\nConstruído com Next.js (App Router), React e TypeScript, consome a Moodle REST API de cada instância e consolida os dados em Supabase/PostgreSQL. O dashboard traz estatísticas e gráficos (Recharts), CRUD de usuários e cursos, e gestão de certificados.\n\nProcessamentos em background são orquestrados com Inngest, e a comunicação com alunos integra WhatsApp e e-mail, fechando o ciclo de gestão e engajamento sem o gestor precisar entrar em cada Moodle individualmente.',
    category: 'web',
    status: 'in-progress',
    featured: true,
    order: 13,
    role: 'Desenvolvedor Full Stack',
    images: [],
    tags: [
      { id: 'nextjs', label: 'Next.js', color: 'bg-black' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'supabase', label: 'Supabase', color: 'bg-emerald-600' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
      { id: 'inngest', label: 'Inngest', color: 'bg-violet-600' },
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript 5',
      'Tailwind CSS 4',
      'Supabase',
      'PostgreSQL',
      'Inngest',
      'Recharts',
      'Moodle REST API',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Integração com a Moodle REST API de múltiplas instâncias com consolidação dos dados em um painel único',
      'Sincronização e processamento em background com Inngest sem bloquear a UI',
      'Gestão centralizada de usuários, cursos e certificados de plataformas distintas',
      'Integração de comunicação com alunos via WhatsApp e e-mail',
    ],
    results: [
      'Painel único consolidando alunos, cursos e certificados de várias instâncias Moodle',
      'Dashboard com estatísticas e gráficos (Recharts) e CRUD completo',
      'Processamento em background orquestrado com Inngest',
      'Canais de comunicação integrados (WhatsApp e e-mail)',
    ],
  },

  // ==========================================
  // AUTOMATION/CRM — FUNIL COMERCIAL WHATSAPP + IA
  // ==========================================

  {
    id: 'funil-comercial-ia',
    slug: 'funil-comercial-ia',
    title: 'Funil Comercial WhatsApp com IA',
    description:
      'Automação de funil comercial via WhatsApp que classifica leads com IA e os move pelo funil sem intervenção manual — n8n, Evolution API e OpenAI',
    longDescription:
      'Sistema de automação de funil comercial via WhatsApp que recebe mensagens, classifica leads com IA e move cada lead pelo funil de vendas sem intervenção manual, do primeiro contato até o pós-call.\n\nO orquestrador é o n8n (self-hosted atrás de Traefik). As mensagens chegam por webhook da Evolution API (WhatsApp); áudios são baixados e transcritos com Whisper, e o conteúdo é classificado em 10 status do funil (lead, em andamento, negociação, call agendada, conversão, recusou, etc.) por um modelo GPT-4o-mini com prompt rico em nuances reais do português brasileiro — gírias, abreviações e horários em linguagem natural. O estado de cada lead é persistido com histórico cronológico.\n\nO diferencial é a arquitetura tolerante a falhas com workflows paralelos: um Shadow Trigger move leads parados por timeout, um fluxo de Confirmação Pós-Call pergunta automaticamente à equipe se a reunião aconteceu, um Health Check proativo detecta silêncio anormal (>6h sem atualização) e alerta antes que uma falha silenciosa passe despercebida, e um Monitor verifica o estado das conexões. PostgreSQL sustenta o backend de n8n e Evolution.',
    category: 'web',
    status: 'completed',
    featured: true,
    order: 11,
    role: 'Arquiteto e Desenvolvedor de Automação',
    images: [],
    tags: [
      { id: 'n8n', label: 'n8n', color: 'bg-emerald-600' },
      { id: 'evolution-api', label: 'Evolution API', color: 'bg-green-600' },
      { id: 'openai', label: 'OpenAI', color: 'bg-purple-700' },
      { id: 'whatsapp', label: 'WhatsApp', color: 'bg-green-500' },
      { id: 'postgresql', label: 'PostgreSQL', color: 'bg-blue-700' },
    ],
    technologies: [
      'n8n',
      'Evolution API (WhatsApp)',
      'OpenAI (Whisper + GPT-4o-mini)',
      'Google Sheets API',
      'PostgreSQL',
      'Traefik',
      'Docker',
    ],
    teamSize: 1,
    endDate: '2025',
    challenges: [
      'Classificação de leads em 10 status do funil com IA capaz de entender nuances reais do português (gírias, abreviações, horários em linguagem natural)',
      'Transcrição de áudios de WhatsApp com Whisper antes da classificação',
      'Arquitetura tolerante a falhas com workflows paralelos (timeout de leads, confirmação pós-call, monitor de conexões)',
      'Health check proativo detectando falhas silenciosas (>6h sem atualização) antes que comprometam o funil',
    ],
    results: [
      'Funil comercial movido automaticamente pela IA, do primeiro contato ao pós-call',
      'Classificação em 10 status com GPT-4o-mini e transcrição de áudios via Whisper',
      'Workflows paralelos resilientes: timeout, confirmação pós-call, health check e monitor de conexões',
      'Detecção proativa de falhas silenciosas evitando perda de leads',
    ],
  },

  // ==========================================
  // REAL-TIME COMMUNICATION — BRASA
  // ==========================================

  {
    id: 'brasa',
    slug: 'brasa',
    title: 'Brasa — Comunicação em Tempo Real',
    description:
      'Plataforma de chat e voz em tempo real com clientes nativos em Rust (desktop e mobile), API .NET 10, gateway WebSocket em Rust e mídia via LiveKit',
    longDescription:
      'A Brasa é uma plataforma de comunicação em tempo real — servidores, canais, mensagens diretas, voz, câmera e compartilhamento de tela — pensada para ser leve, segura e nativa, em vez de mais um app web empacotado. A interface está disponível em sete idiomas.\n\nOs clientes são nativos: o desktop usa Rust com iced (renderização por software ou GPU) e o mobile usa Rust com Slint, começando por Android. A meta de engenharia é um cliente que ocupe de 20 a 40 MB de RAM em modo leve ocioso.\n\nNo servidor, uma API em C# / ASP.NET Core (.NET 10) cuida de REST, autenticação, regras de negócio e cobrança, enquanto um gateway em Rust (axum + tokio) cuida só do transporte WebSocket em tempo real. API e gateway conversam por NATS, a persistência é PostgreSQL 18 e a mídia (voz, câmera e tela) passa por um SFU LiveKit com WebRTC nativo. Plugins oficiais rodam em WebAssembly, isolados do núcleo.\n\nO contrato entre as linguagens é verificado: os mesmos arquivos JSON de contrato são validados por testes em C# e em Rust, de modo que API, gateway e clientes não divergem sem a suíte quebrar. O servidor sobe inteiro com um docker compose, e o CI cobre testes unitários, de integração, e2e e clippy com warnings como erro.',
    category: 'system',
    status: 'in-progress',
    featured: true,
    order: 5.5,
    role: 'Criador e Arquiteto',
    thumbnail: {
      url: '/assets/images/projects/system/project-brasa/app-chat.webp',
      alt: 'Brasa — Cliente desktop com conversa, mensagem fixada e reações',
    },
    images: [
      {
        url: '/assets/images/projects/system/project-brasa/app-chat.webp',
        alt: 'Cliente desktop nativo com conversas, mensagem fixada e reações',
      },
      {
        url: '/assets/images/projects/system/project-brasa/app-menu.webp',
        alt: 'Menu de ações da mensagem: reagir, responder, fixar e encaminhar',
      },
      {
        url: '/assets/images/projects/system/project-brasa/site.webp',
        alt: 'Site de apresentação e download da Brasa',
      },
    ],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'dotnet', label: '.NET 10', color: 'bg-violet-700' },
      { id: 'webrtc', label: 'WebRTC / LiveKit', color: 'bg-pink-600' },
      { id: 'websocket', label: 'WebSocket', color: 'bg-emerald-600' },
      { id: 'postgresql', label: 'PostgreSQL 18', color: 'bg-blue-700' },
    ],
    technologies: [
      'Rust (iced, Slint, axum, tokio)',
      'C# / ASP.NET Core (.NET 10)',
      'PostgreSQL 18',
      'NATS',
      'LiveKit (SFU) + WebRTC',
      'WebAssembly (plugins)',
      'Next.js (site estático)',
      'Docker Compose',
    ],
    teamSize: 1,
    startDate: '2026',
    challenges: [
      'Cliente desktop nativo em Rust com meta de 20–40 MB de RAM em modo leve ocioso',
      'Gateway WebSocket separado da API: transporte em Rust, regras de negócio em .NET, ligados por NATS sem acoplar as duas stacks',
      'Voz, câmera e compartilhamento de tela via SFU LiveKit e WebRTC nativo, com a chave administrativa do serviço de mídia nunca exposta ao cliente',
      'Contrato único entre C# e Rust: JSON de contrato validado pelas duas suítes para impedir divergência silenciosa de protocolo',
      'Plugins em WebAssembly com isolamento do núcleo e interface em sete idiomas mantida por scripts de i18n',
    ],
    results: [
      'Clientes nativos de desktop e Android a partir do mesmo ecossistema Rust, com servidor completo subindo em um único docker compose',
      'Latência de mensagem de ~15 ms medida em localhost (uma amostra, a ser reconfirmada em produção)',
      'Suíte de testes em três níveis (unitário, contrato e ponta a ponta) com clippy sem warnings no CI',
      'Documentação técnica organizada por assunto, com medições de desempenho registradas',
    ],
  },

  // ==========================================
  // AI MOBILE — CRIE VOCÊ
  // ==========================================

  {
    id: 'crie-voce',
    slug: 'crie-voce',
    title: 'Crie Você — Artes com IA',
    description:
      'App mobile que transforma a foto de um produto em arte de divulgação com Claude + gpt-image — Expo SDK 56, Supabase e Edge Functions',
    longDescription:
      'O Crie Você é um app mobile para pequenos empreendedores 50+ que transforma a foto de um produto em uma arte profissional de divulgação (Feed, Stories e WhatsApp) em segundos, aplicando a identidade visual do negócio. A interface foi desenhada para esse público: botões grandes, fluxo linear e linguagem simples.\n\nA geração usa duas IAs com papéis separados: o Claude atua como diretor de arte, lendo o perfil do negócio (nicho, cores, logo) e escrevendo o prompt ideal; o gpt-image-1.5 recebe a foto real do produto mais esse prompt e compõe a arte final com texto e preço. Quando o usuário não aprova, descreve o ajuste em português e a arte é refinada de forma iterativa a partir da versão atual. Uma Consultora IA sugere diariamente uma ideia conectada ao nicho e ao dia da semana.\n\nAs chaves das duas APIs nunca vão no app: toda chamada secreta roda em Supabase Edge Functions (Deno), com Auth, Postgres com RLS e Storage no mesmo backend. O app é Expo SDK 56 com expo-router e TypeScript estrito, e o build sai pelo EAS.',
    category: 'mobile',
    status: 'in-progress',
    featured: true,
    order: 9.5,
    role: 'Arquiteto e Desenvolvedor Full Stack',
    images: [],
    tags: [
      { id: 'expo', label: 'Expo SDK 56', color: 'bg-gray-800' },
      { id: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
      { id: 'supabase', label: 'Supabase', color: 'bg-emerald-600' },
      { id: 'claude', label: 'Claude', color: 'bg-orange-600' },
      { id: 'openai', label: 'gpt-image', color: 'bg-purple-700' },
    ],
    technologies: [
      'Expo SDK 56',
      'React Native 0.85',
      'TypeScript (strict)',
      'expo-router',
      'Supabase (Auth, Postgres + RLS, Storage)',
      'Supabase Edge Functions (Deno)',
      'Claude (Anthropic)',
      'gpt-image-1.5 (OpenAI)',
      'EAS Build',
    ],
    teamSize: 1,
    startDate: '2026',
    challenges: [
      'Separar papéis entre as IAs: Claude como diretor de arte que escreve o prompt e gpt-image-1.5 como executor que edita a foto real do produto',
      'Manter chaves secretas fora do bundle do app, concentrando toda chamada paga em Edge Functions com RLS no banco',
      'Refino iterativo em linguagem natural: regenerar a partir da arte atual e do prompt anterior, sem recomeçar do zero',
      'UX para público 50+: fluxo linear, botões grandes e vocabulário sem jargão',
    ],
    results: [
      'Fluxo completo do cadastro do negócio à arte aprovada, com galeria, download e compartilhamento',
      'Consultora IA diária que cria sugestões de arte por nicho e dia da semana com um toque',
      'Backend único no Supabase (Auth, banco com RLS, Storage e Edge Functions) com custos de geração documentados',
      'Pipeline de build e distribuição via EAS para Android e iOS',
    ],
  },

  // ==========================================
  // AI RESEARCH — ZYRA
  // ==========================================

  {
    id: 'zyra',
    slug: 'zyra',
    title: 'Zyra — IA Cognitiva Local',
    description:
      'IA autônoma que raciocina sobre um grafo de conhecimento com fontes rastreáveis, sem LLM e 100% local em CPU — Python, SQLite e embeddings',
    longDescription:
      'A Zyra é uma IA cognitiva construída do zero com uma premissa oposta à dos LLMs: a inteligência vem da estrutura do conhecimento, não do tamanho do modelo. Ela não é um wrapper de LLM — o raciocínio é explícito e auditável, feito por código Python que percorre um grafo de entidades e relações tipadas, cada uma com peso e fonte.\n\nO sistema tem dois planos. O plano reativo responde (Input → Encoder → Reasoner → Composer → Output). O plano autônomo pensa sozinho em um tick de 30 segundos: ingere novos documentos de uma caixa de entrada, consome uma fila de pensamentos, detecta contradições no grafo e gera perguntas derivadas para resolvê-las. Toda afirmação pode ser rastreada até a fonte original, e a Zyra diz "não sei" quando não há evidência.\n\nO conhecimento fica em SQLite com embeddings, o que permite recuperação semântica rodando 100% local em CPU, sem API externa. Na versão atual (0.3, Deep Retrieval Stack) ela aprende em runtime a partir de PDFs e textos, e o comportamento é controlado por comandos como /teach, /inbox, /learn, /confidence e /sources.',
    category: 'system',
    status: 'in-progress',
    featured: false,
    order: 30,
    role: 'Criador e Engenheiro',
    images: [],
    tags: [
      { id: 'python', label: 'Python', color: 'bg-blue-700' },
      {
        id: 'knowledge-graph',
        label: 'Grafo de Conhecimento',
        color: 'bg-emerald-600',
      },
      { id: 'sqlite', label: 'SQLite', color: 'bg-sky-600' },
      { id: 'embeddings', label: 'Embeddings', color: 'bg-purple-600' },
    ],
    technologies: [
      'Python 3.11',
      'SQLite',
      'sentence-transformers (embeddings)',
      'Grafo de conhecimento tipado',
      'Loop autônomo em background',
      'Testes automatizados',
    ],
    teamSize: 1,
    startDate: '2026',
    challenges: [
      'Raciocínio explícito e auditável sobre grafo, sem pesos opacos: cada conclusão aponta para a fonte original',
      'Loop autônomo que ingere conhecimento, detecta contradições e gera as próprias perguntas sem prompt humano',
      'Recuperação semântica rodando 100% local em CPU, sem dependência de API externa',
    ],
    results: [
      'IA funcional e local que aprende em runtime a partir de PDFs e textos',
      'Detecção de contradições e opinião com nível de confiança e fontes citadas',
      'Versão 0.3 com stack de recuperação profunda e base de testes automatizados',
    ],
  },

  // ==========================================
  // VOICE AI — IACALL
  // ==========================================

  {
    id: 'iacall',
    slug: 'iacall',
    title: 'IAcall — Tradutor de Voz para Discord',
    description:
      'Bots em Rust que traduzem fala PT-BR ↔ EN em tempo real numa call do Discord, com legendas e kill-switch de custo',
    longDescription:
      'O IAcall traduz a fala de uma call do Discord em tempo real: o que você fala em português sai em inglês, e o que o outro fala em inglês sai em português, com legendas das duas direções em um canal de texto.\n\nA arquitetura usa dois bots no mesmo canal de voz, um por direção, cada um com sua própria sessão do modelo gpt-realtime-translate da OpenAI. Cada participante muta localmente o bot da língua que não quer ouvir — o mute local do Discord afeta só quem mutou, então não é preciso nenhuma lógica de roteamento por usuário.\n\nO projeto é um workspace Rust com dois crates: translator-core, que fala com a API de tradução (áudio 24 kHz mono PCM16), e discord-bot, que cuida da conexão de voz e dos comandos /join e /leave. Como a tradução em tempo real cobra por minuto, há um kill-switch (SESSION_MAX_MINUTES) que derruba as sessões após o limite, protegendo contra esquecer o bot ligado.',
    category: 'system',
    status: 'completed',
    featured: false,
    order: 31,
    role: 'Criador e Desenvolvedor',
    images: [],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'discord', label: 'Discord', color: 'bg-indigo-600' },
      { id: 'openai', label: 'OpenAI Realtime', color: 'bg-purple-700' },
    ],
    technologies: [
      'Rust (Cargo Workspaces)',
      'OpenAI gpt-realtime-translate',
      'Discord Voice',
      'Áudio PCM16 24 kHz',
    ],
    teamSize: 1,
    endDate: '2026',
    challenges: [
      'Tradução bidirecional simultânea com duas sessões independentes (PT→EN e EN→PT) sem eco entre os bots',
      'Roteamento de áudio resolvido pelo mute local do Discord, sem lógica por usuário no servidor',
      'Controle de custo de uma API cobrada por minuto, com limite de sessão configurável',
    ],
    results: [
      'Tradução de voz em tempo real em call do Discord com legendas nas duas direções',
      'Workspace Rust com core de tradução isolado do bot, testável por exemplo com arquivo WAV',
      'Kill-switch de custo evitando sessões esquecidas ligadas',
    ],
  },

  // ==========================================
  // GRAPHICS — BLACK HOLE
  // ==========================================

  {
    id: 'black-hole-rs',
    slug: 'black-hole-rs',
    title: 'Black Hole RS',
    description:
      'Simulação em tempo real de um buraco negro de Schwarzschild com ray tracing de geodésicas na GPU — Rust, wgpu e WGSL',
    longDescription:
      'Simulação em tempo real de um buraco negro de Schwarzschild, escrita em Rust com wgpu. A luz é traçada na GPU por um compute shader em WGSL que integra geodésicas nulas com RK4 de passo adaptativo, produzindo lente gravitacional, disco de acreção com Doppler beaming e redshift gravitacional, fundo estelar distorcido e uma grade de curvatura baseada no paraboloide de Flamm.\n\nO código trabalha em unidades geométricas (G = c = 1, raio de Schwarzschild = 1): a deflexão é integrada a partir da aceleração a = −(3/2) h² r̂ / r⁴, o disco vai da órbita estável mais interna (3 r_s) até 12 r_s com temperatura proporcional a r^(−3/4), e o Doppler beaming segue (1 + v·cosθ)^(−3). A câmera orbita com o mouse, tem zoom por scroll e alterna entre qualidade alta e leve em tempo de execução. Inspirado em um projeto C++/OpenGL, aqui reescrito em Rust com backend gráfico escolhido pelo wgpu (Vulkan, DX12 ou Metal).',
    category: 'system',
    status: 'completed',
    featured: false,
    order: 32,
    role: 'Criador',
    thumbnail: {
      url: '/assets/images/projects/system/project-black-hole-rs/main.webp',
      alt: 'Black Hole RS — Buraco negro com disco de acreção e grade de curvatura',
    },
    images: [
      {
        url: '/assets/images/projects/system/project-black-hole-rs/main.webp',
        alt: 'Simulação em tempo real com lente gravitacional, disco de acreção e grade de curvatura',
      },
    ],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'wgpu', label: 'wgpu', color: 'bg-cyan-600' },
      { id: 'wgsl', label: 'WGSL', color: 'bg-purple-600' },
      { id: 'physics', label: 'Física', color: 'bg-emerald-600' },
    ],
    technologies: [
      'Rust',
      'wgpu (Vulkan / DX12 / Metal)',
      'WGSL (compute shader)',
      'Integração RK4 adaptativa',
      'Relatividade geral (métrica de Schwarzschild)',
    ],
    teamSize: 1,
    endDate: '2026',
    challenges: [
      'Integrar geodésicas nulas por pixel na GPU com RK4 de passo adaptativo proporcional a (r − r_s)',
      'Doppler beaming e redshift gravitacional aplicados ao disco de acreção sem custo proibitivo em tempo real',
      'Alternância de qualidade em tempo de execução para rodar em GPUs menos potentes',
    ],
    results: [
      'Simulação interativa em tempo real com lente gravitacional e disco de acreção fisicamente motivados',
      'Grade de curvatura (embedding de Flamm) sobreposta para visualizar a geometria do espaço-tempo',
      'Código portátil entre Vulkan, DX12 e Metal graças ao wgpu, com testes via cargo test',
    ],
  },

  // ==========================================
  // PROGRAMMING LANGUAGE — VEX
  // ==========================================

  {
    id: 'vex-lang',
    slug: 'vex-lang',
    title: 'Vex Lang',
    description:
      'Linguagem de programação de sistemas compilada via LLVM, com ownership sem borrow checker — lexer, parser, type checker e codegen em Rust',
    longDescription:
      'A Vex é uma linguagem de programação de sistemas em desenvolvimento ativo, com a ambição de ser rápida como C++, segura como Rust e legível como Python. Compila para binário nativo (Linux e Windows) via LLVM, sem coletor de lixo.\n\nO modelo de memória combina generational references (inspirado em Vale) com linear types opcionais (inspirado em Austral) para recursos críticos, evitando o custo cognitivo do borrow checker. Seguindo o princípio do Zig, não há fluxo de controle escondido: sem exceptions implícitas e sem alocações invisíveis.\n\nO compilador, escrito em Rust, já tem um MVP ponta a ponta: lexer (logos), parser escrito à mão com Pratt parsing, resolução de nomes com HIR, type checker bidirecional, MIR em forma de CFG e codegen LLVM com linker — `vex run examples/fib.vex` imprime 55. Faltam a análise de ownership, formatador, stdlib formal, LSP e benchmarks, todos mapeados no roadmap.',
    category: 'system',
    status: 'in-progress',
    featured: false,
    order: 33,
    role: 'Criador e Engenheiro de Compiladores',
    images: [],
    tags: [
      { id: 'rust', label: 'Rust', color: 'bg-orange-700' },
      { id: 'llvm', label: 'LLVM', color: 'bg-red-700' },
      { id: 'compiler', label: 'Compilador', color: 'bg-emerald-600' },
    ],
    technologies: [
      'Rust',
      'LLVM 17',
      'logos (lexer)',
      'Parser Pratt escrito à mão',
      'Type checker bidirecional',
      'MIR (CFG)',
    ],
    githubUrl: 'https://github.com/Jeffinp/vex',
    teamSize: 1,
    startDate: '2026',
    challenges: [
      'Modelo de ownership híbrido (generational references + linear types) sem a rigidez do borrow checker',
      'Type checker bidirecional com inferência local e mensagens de erro claras',
      'Pipeline completo de compilação: lexer → parser → HIR → MIR → LLVM → binário nativo',
    ],
    results: [
      'MVP ponta a ponta executando programas reais (recursão, structs, métodos e arrays)',
      'Compilação nativa para Linux e Windows via LLVM',
      'Código aberto sob licença MIT, com documentação de design e roadmap por fases',
    ],
  },
]

/**
 * Helper: Obter projetos por categoria
 */
export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((project) => project.category === category)
}

/**
 * Helper: Obter projetos em destaque
 */
export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
}

/**
 * Helper: Obter projeto por slug
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/**
 * Helper: Obter categorias únicas
 */
export function getProjectCategories(): ProjectCategory[] {
  const categories = new Set(projects.map((p) => p.category))
  return Array.from(categories)
}
