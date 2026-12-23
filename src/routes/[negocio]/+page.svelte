<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const negocio = $derived(data.negocio);
	const precio = new Intl.NumberFormat('es-AR', {
		style: 'currency',
		currency: 'ARS',
		maximumFractionDigits: 0
	});
</script>

<h2>Servicios</h2>
<ul>
	{#each negocio.servicios as servicio (servicio.nombre)}
		<li>
			<span>{servicio.nombre} ({servicio.minutos} min)</span>
			<strong>{precio.format(servicio.precio)}</strong>
		</li>
	{/each}
</ul>

<h2>Barberos</h2>
<p>{negocio.barberos.join(', ')}</p>

{#if negocio.modulos.resenas}
	<h2>Reseñas</h2>
	<p>Módulo activado para esta barbería.</p>
{/if}

<style>
	ul {
		list-style: none;
		padding: 0;
	}
	li {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--principal);
	}
</style>
