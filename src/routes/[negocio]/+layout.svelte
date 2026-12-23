<script lang="ts">
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const negocio = $derived(data.negocio);
</script>

<svelte:head>
	<title>{negocio.nombre} | Turnos</title>
</svelte:head>

<div
	class="web"
	style:--fondo={negocio.diseno.fondo}
	style:--texto={negocio.diseno.texto}
	style:--principal={negocio.diseno.principal}
	style:--sobre-principal={negocio.diseno.sobrePrincipal}
>
	<header>
		<h1>{negocio.nombre}</h1>
		<p>{negocio.bienvenida}</p>
	</header>
	<main>{@render children()}</main>
</div>

<style>
	.web {
		min-height: 100dvh;
		background: var(--fondo);
		color: var(--texto);
	}
	header {
		background: var(--principal);
		color: var(--sobre-principal);
		padding: 2rem 1.25rem;
	}
	h1,
	p {
		margin: 0;
	}
	main {
		max-width: 40rem;
		padding: 1.25rem;
	}
</style>
