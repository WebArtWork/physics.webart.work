import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
	{ path: 'profile', renderMode: RenderMode.Client },
	{ path: 'practice/:scope', renderMode: RenderMode.Client },
	{ path: '**', renderMode: RenderMode.Prerender },
];
