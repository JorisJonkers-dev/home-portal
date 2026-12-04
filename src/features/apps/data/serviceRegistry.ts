export interface ServiceEntry {
  permission: string
  label: string
  url: string
  iconUrl: string
  description: string
}

const DEFAULT_STACK_DOMAIN = 'jorisjonkers.dev'

function resolveStackDomain(hostname?: string): string {
  if (!hostname || hostname === 'localhost' || hostname === '127.0.0.1') {
    return DEFAULT_STACK_DOMAIN
  }

  const parts = hostname.split('.')
  if (parts.length < 2) {
    return DEFAULT_STACK_DOMAIN
  }

  return parts.slice(-2).join('.')
}

function buildServiceUrl(subdomain: string, path = '/'): string {
  const hostname = typeof window !== 'undefined' ? window.location.hostname : undefined
  const domain = resolveStackDomain(hostname)
  return `https://${subdomain}.${domain}${path}`
}

export const SERVICE_REGISTRY: ServiceEntry[] = [
  {
    permission: 'VAULT',
    label: 'Vault',
    url: buildServiceUrl('vault'),
    iconUrl: '/icons/vault.svg',
    description: 'Secrets management',
  },
  {
    permission: 'MAIL',
    label: 'Stalwart',
    // v0.16 serves the webadmin at /admin (root returns 404).
    url: buildServiceUrl('stalwart', '/admin/'),
    iconUrl: '/icons/stalwart.svg',
    description: 'Mail server',
  },
  {
    permission: 'N8N',
    label: 'n8n',
    url: buildServiceUrl('n8n'),
    iconUrl: '/icons/n8n.ico',
    description: 'Workflow automation',
  },
  {
    permission: 'GRAFANA',
    label: 'Grafana',
    url: buildServiceUrl('grafana'),
    iconUrl: '/icons/grafana.png',
    description: 'Observability dashboard',
  },
  {
    permission: 'AGENTS',
    label: 'Agents',
    url: buildServiceUrl('agents'),
    iconUrl: '/icons/agents.svg',
    description: 'AI agents',
  },
  {
    permission: 'HERMES',
    label: 'Hermes',
    url: buildServiceUrl('hermes'),
    iconUrl: '/icons/hermes.svg',
    description: 'Autonomous agent dashboard',
  },
  {
    permission: 'DASHBOARD',
    label: 'Cluster Dashboard',
    url: buildServiceUrl('dashboard'),
    iconUrl: '/icons/headlamp.png',
    description: 'Headlamp kubernetes dashboard',
  },
  {
    permission: 'TRAEFIK',
    label: 'Traefik',
    url: buildServiceUrl('traefik'),
    iconUrl: '/icons/traefik.png',
    description: 'Edge router dashboard',
  },
  {
    permission: 'RABBITMQ',
    label: 'RabbitMQ',
    url: buildServiceUrl('rabbitmq'),
    iconUrl: '/icons/rabbitmq.svg',
    description: 'Message broker',
  },
  {
    permission: 'STATUS',
    label: 'Status',
    url: buildServiceUrl('status'),
    iconUrl: '/icons/gatus.svg',
    description: 'Service status monitor',
  },
  {
    permission: 'JELLYFIN',
    label: 'Jellyfin',
    url: buildServiceUrl('jellyfin'),
    iconUrl: '/icons/jellyfin.svg',
    description: 'Media server',
  },
  {
    permission: 'JELLYSEERR',
    label: 'Jellyseerr',
    url: buildServiceUrl('jellyseerr'),
    iconUrl: '/icons/jellyseerr.svg',
    description: 'Media requests',
  },
  {
    permission: 'SONARR',
    label: 'Sonarr',
    url: buildServiceUrl('sonarr'),
    iconUrl: '/icons/sonarr.png',
    description: 'TV series manager',
  },
  {
    permission: 'RADARR',
    label: 'Radarr',
    url: buildServiceUrl('radarr'),
    iconUrl: '/icons/radarr.png',
    description: 'Movie manager',
  },
  {
    permission: 'BAZARR',
    label: 'Bazarr',
    url: buildServiceUrl('bazarr'),
    iconUrl: '/icons/bazarr.png',
    description: 'Subtitle manager',
  },
  {
    permission: 'PROWLARR',
    label: 'Prowlarr',
    url: buildServiceUrl('prowlarr'),
    iconUrl: '/icons/prowlarr.png',
    description: 'Indexer manager',
  },
  {
    permission: 'QBITTORRENT',
    label: 'qBittorrent',
    url: buildServiceUrl('qbittorrent'),
    iconUrl: '/icons/qbittorrent.png',
    description: 'Torrent client',
  },
  {
    permission: 'IMMICH',
    label: 'Immich',
    url: buildServiceUrl('immich'),
    iconUrl: '/icons/immich.svg',
    description: 'Photo library',
  },
  {
    permission: 'ADGUARD',
    label: 'AdGuard Home',
    url: buildServiceUrl('adguard'),
    iconUrl: '/icons/adguard.svg',
    description: 'DNS filter',
  },
  {
    permission: 'WOLF',
    label: 'Wolf',
    url: buildServiceUrl('wolf'),
    iconUrl: '/icons/wolf.svg',
    description: 'Game streaming control',
  },
  {
    // The UI shows every bank, private included, so it takes the private grant.
    permission: 'MEMORY_PRIVATE',
    label: 'Hindsight',
    url: buildServiceUrl('hindsight'),
    iconUrl: '/icons/hindsight.svg',
    description: 'Shared agent memory',
  },
  {
    permission: 'NOTES',
    label: 'Outline',
    url: buildServiceUrl('notes'),
    iconUrl: '/icons/outline.svg',
    description: 'Shared wiki and notes',
  },
  {
    permission: 'OVERLEAF',
    label: 'Overleaf',
    url: buildServiceUrl('overleaf'),
    iconUrl: '/icons/overleaf.svg',
    description: 'Collaborative LaTeX editor',
  },
  {
    permission: 'TRIBELT',
    label: 'Tribelt stats',
    url: buildServiceUrl('tribelt', '/stats'),
    iconUrl: '/icons/tribelt.svg',
    description: 'Visitor and crawler stats for the Tribelt mirror',
  },
  {
    permission: 'GRIMOIRE',
    label: 'Grimoire',
    url: buildServiceUrl('grimoire'),
    iconUrl: '/icons/grimoire.svg',
    description: 'D&D 5e campaigns and live table',
  },
  {
    permission: 'FINDABILITY_EXPLORER',
    label: 'Findability Explorer',
    url: buildServiceUrl('digital-strategy'),
    iconUrl: '/icons/findability-explorer.svg',
    description: 'How Tribelt is found by search engines and AI assistants',
  },
  {
    permission: 'OMNIGENT',
    label: 'Omnigent',
    url: buildServiceUrl('omnigent'),
    iconUrl: '/icons/omnigent.svg',
    description: 'Coding agents on the workstations, with their sessions',
  },
]

// Grantable from the admin page but without a web UI, so no tile.
export const GRANT_ONLY_PERMISSIONS: string[] = ['MEMORY_API', 'MEMORY_MCP']

export function getAccessibleServices(permissions: string[]): ServiceEntry[] {
  const permSet = new Set(permissions)
  return SERVICE_REGISTRY.filter((s) => permSet.has(s.permission))
}
