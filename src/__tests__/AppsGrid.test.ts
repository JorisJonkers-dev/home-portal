import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import AppsGrid from '../features/apps/components/AppsGrid.vue'
import { useAuthStore } from '../features/auth'

const IconStub = defineComponent({ template: '<span />' })

function mountGrid() {
  return mount(AppsGrid, {
    global: {
      stubs: { Icon: IconStub },
    },
  })
}

describe('appsGrid', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('renders nothing when user has no permissions', () => {
    const wrapper = mountGrid()
    expect(wrapper.find('section').exists()).toBe(false)
  })

  it('renders service cards matching user permissions', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_GRAFANA', 'SERVICE_VAULT']

    const wrapper = mountGrid()
    expect(wrapper.find('section').exists()).toBe(true)
    const cards = wrapper.findAll('a')
    expect(cards).toHaveLength(2)
  })

  // Overleaf is the one tile whose grant is the ONLY gate in front of the
  // service: Community Edition has no SSO, so the forward-auth middleware and
  // SERVICE_OVERLEAF are the whole check. A registry entry keyed to a
  // permission name that auth-api does not issue renders nothing and fails
  // silently, so the pairing is asserted rather than eyeballed.
  it('renders the Overleaf card for a grantee, pointing at the right host', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_OVERLEAF']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://overleaf.jorisjonkers.dev/')
  })

  it('renders the Tribelt stats card for a grantee, pointing at the stats path', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_TRIBELT']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://tribelt.jorisjonkers.dev/stats')
  })

  it('renders the Grimoire card for a grantee, pointing at the app root', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_GRIMOIRE']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://grimoire.jorisjonkers.dev/')
  })

  it('renders the Findability Explorer card for a grantee, pointing at the app root', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_FINDABILITY_EXPLORER']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://digital-strategy.jorisjonkers.dev/')
  })

  it('renders the Omnigent card for a grantee, pointing at the server root', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_OMNIGENT']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://omnigent.jorisjonkers.dev/')
  })

  it('renders the Hindsight card for a MEMORY_PRIVATE grantee, pointing at the dashboard', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_MEMORY_PRIVATE']

    const wrapper = mountGrid()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes('href')).toBe('https://hindsight.jorisjonkers.dev/')
  })

  it('renders no card for the API-only memory grants', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_MEMORY_MCP', 'SERVICE_MEMORY_API']

    expect(mountGrid().findAll('a')).toHaveLength(0)
  })

  it('renders all services for admin with all permissions', () => {
    const authStore = useAuthStore()
    authStore.roles = [
      'ROLE_ADMIN',
      'SERVICE_VAULT',
      'SERVICE_MAIL',
      'SERVICE_N8N',
      'SERVICE_GRAFANA',
      'SERVICE_AGENTS',
      'SERVICE_DASHBOARD',
      'SERVICE_TRAEFIK',
      'SERVICE_RABBITMQ',
      'SERVICE_STATUS',
      'SERVICE_JELLYFIN',
      'SERVICE_JELLYSEERR',
      'SERVICE_SONARR',
      'SERVICE_RADARR',
      'SERVICE_BAZARR',
      'SERVICE_PROWLARR',
      'SERVICE_QBITTORRENT',
    ]

    const wrapper = mountGrid()
    const cards = wrapper.findAll('a')
    expect(cards).toHaveLength(16)
  })

  it('renders nothing when user has no service permissions', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER']

    const wrapper = mountGrid()
    expect(wrapper.find('section').exists()).toBe(false)
    expect(wrapper.findAll('a')).toHaveLength(0)
  })

  it('filters services correctly by single permission', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_GRAFANA']

    const wrapper = mountGrid()
    const cards = wrapper.findAll('a')
    expect(cards).toHaveLength(1)
    expect(wrapper.text()).toContain('Grafana')
  })

  it('service cards have correct href attributes', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_GRAFANA', 'SERVICE_VAULT']

    const wrapper = mountGrid()
    const links = wrapper.findAll('a')
    const hrefs = links.map((l) => l.attributes('href'))
    expect(hrefs).toContain('https://grafana.jorisjonkers.dev/')
    expect(hrefs).toContain('https://vault.jorisjonkers.dev/')
  })

  it('service cards have target=_blank', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_USER', 'SERVICE_GRAFANA']

    const wrapper = mountGrid()
    const links = wrapper.findAll('a')
    for (const link of links) {
      expect(link.attributes('target')).toBe('_blank')
    }
  })
})
