import { error } from '@sveltejs/kit';
import { obtenerNegocio } from '#lib/server/negocios.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ params }) => {
	const negocio = await obtenerNegocio(params.negocio);
	if (!negocio) error(404, 'No encontramos esa barbería');
	return { negocio };
};
