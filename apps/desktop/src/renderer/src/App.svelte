<script lang="ts">
  import { fade } from 'svelte/transition';

  let response = $state<string>('');

  async function handlePing() {
    try {
      const res = await window.electron.ping();
      if (res.success) {
        response = res.data;
      }
    } catch (err) {
      console.error('[App] Ping failed', err);
    }
  }
</script>

<main class="h-screen w-screen flex items-center justify-center bg-ag-bg">
  <div class="bg-ag-surface p-8 rounded-xl shadow-lg border border-ag-border w-96 text-center transition-all duration-200 ease-in-out hover:-translate-y-[2px] hover:bg-ag-surface-hover">
    <h1 class="text-3xl font-bold mb-4 text-ag-text-primary">Yunodev</h1>
    <p class="text-ag-text-secondary mb-6">Electron + Svelte + Vite Workspace</p>
    
    <button 
      class="bg-ag-primary text-ag-bg px-4 py-2 rounded-md font-semibold transition-colors hover:bg-ag-primary-hover active:scale-95 focus:outline-none focus:ring-2 focus:ring-ag-primary focus:ring-offset-2 focus:ring-offset-ag-bg w-full"
      onclick={handlePing}
    >
      Ping Main Process
    </button>

    {#if response}
      <p class="mt-4 text-ag-accent font-medium transition-all" transition:fade>
        Response: {response}
      </p>
    {/if}
  </div>
</main>
