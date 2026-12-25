<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ source: string }>()
const { isDark } = useData()
const svg = ref('')

onMounted(() => {
  watch([() => props.source, isDark], async ([source, dark], _, onCleanup) => {
    let cancelled = false
    onCleanup(() => { cancelled = true })
    try {
      const { default: mermaid } = await import('mermaid')
      if (cancelled) return
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' })
      const result = await mermaid.render(`diagram-${crypto.randomUUID()}`, source)
      if (!cancelled) svg.value = result.svg
    } catch (error) {
      if (cancelled) return
      svg.value = ''
      console.error('Mermaid rendering failed', error)
    }
  }, { immediate: true })
})
</script>

<template>
  <div v-if="svg" class="diagram" v-html="svg" />
  <pre v-else><code>{{ source }}</code></pre>
</template>

<style scoped>
.diagram {
  margin: 1.5rem 0;
  overflow-x: auto;
}
.diagram :deep(svg) {
  margin: auto;
}
</style>
