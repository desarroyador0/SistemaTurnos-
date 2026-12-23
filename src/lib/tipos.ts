export type Negocio = {
	slug: string;
	nombre: string;
	bienvenida: string;
	diseno: { fondo: string; texto: string; principal: string; sobrePrincipal: string };
	modulos: { resenas: boolean };
	servicios: { nombre: string; precio: number; minutos: number }[];
	barberos: string[];
};
