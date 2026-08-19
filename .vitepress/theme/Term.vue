<script setup lang="ts">
import { ref, computed } from 'vue';
import termsData from '../terms.json';

const props = defineProps<{ name: string }>();

const term = computed(() => {
  const found = (termsData as Record<string, any>)[props.name];
  if (import.meta.env.DEV && !found) {
    console.warn(`[Term] Missing entry for: ${props.name}`);
  }
  return found;
});

const show = ref(false);
</script>

<template>
  <span
    v-if="term"
    class="term"
    @mouseenter="show = true"
    @mouseleave="show = false"
  >
    <code class="term-word">{{ name }}</code>
    <Transition name="term-fade">
      <span v-if="show" class="term-tooltip">
        <span class="term-phonetic">/{{ term.phonetic }}/</span>
        <strong class="term-en">{{ term.en }}</strong>
        <span class="term-zh">{{ term.zh }}</span>
        <span class="term-category">{{ term.category }}</span>
      </span>
    </Transition>
  </span>
  <code v-else class="term-missing">{{ name }}</code>
</template>

<style scoped>
.term {
  position: relative;
  cursor: help;
  white-space: nowrap;
}

.term-word {
  border-bottom: 1px dotted var(--vp-c-text-2);
  border-radius: 2px;
  padding: 0 2px;
  font-size: 0.9em;
}

.term-missing {
  border-bottom: 1px dotted var(--vp-c-text-3);
  border-radius: 2px;
  padding: 0 2px;
  font-size: 0.9em;
  opacity: 0.85;
}

.term-tooltip {
  position: absolute;
  bottom: 1.6em;
  left: 50%;
  transform: translateX(-50%);
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  padding: 8px 12px;
  width: 320px;
  max-width: 90vw;
  z-index: 100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  white-space: normal;
  font-size: 0.85em;
  line-height: 1.5;
}

.term-phonetic {
  color: var(--vp-c-text-2);
  font-style: italic;
  font-size: 0.95em;
}

.term-en {
  color: var(--vp-c-text-1);
  font-size: 0.95em;
}

.term-zh {
  color: var(--vp-c-text-1);
}

.term-category {
  display: inline-block;
  align-self: flex-start;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 0.8em;
  margin-top: 2px;
}

.term-fade-enter-active,
.term-fade-leave-active {
  transition: opacity 0.15s ease;
}

.term-fade-enter-from,
.term-fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .term-tooltip {
    width: 260px;
    left: 0;
    transform: none;
  }
}
</style>
