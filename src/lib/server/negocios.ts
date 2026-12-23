import type { Negocio } from '#lib/tipos.ts';

// PRUEBA TÉCNICA: barberías ficticias. Cuando existan las tablas, estos datos salen de TurnosRest
// y solo cambia obtenerNegocio: el resto de la web no sabe de dónde vienen.
const NEGOCIOS: Negocio[] = [
	{
		slug: 'quercia',
		nombre: 'Quercia',
		bienvenida: 'Barbería clásica',
		diseno: { fondo: '#1d2320', texto: '#f3f1ea', principal: '#d9a441', sobrePrincipal: '#1d2320' },
		modulos: { resenas: true },
		servicios: [
			{ nombre: 'Corte', precio: 12000, minutos: 30 },
			{ nombre: 'Corte y barba', precio: 17000, minutos: 45 }
		],
		barberos: ['Barbero A', 'Barbero B']
	},
	{
		slug: 'barberia-juan',
		nombre: 'Barbería Juan',
		bienvenida: 'Cortes para toda la familia',
		diseno: { fondo: '#ffffff', texto: '#14213d', principal: '#0b5fa5', sobrePrincipal: '#ffffff' },
		modulos: { resenas: false },
		servicios: [
			{ nombre: 'Corte adulto', precio: 10000, minutos: 30 },
			{ nombre: 'Corte infantil', precio: 8000, minutos: 20 },
			{ nombre: 'Color', precio: 25000, minutos: 90 }
		],
		barberos: ['Juan']
	}
];

export async function obtenerNegocio(slug: string): Promise<Negocio | undefined> {
	return NEGOCIOS.find((n) => n.slug === slug.toLowerCase());
}
