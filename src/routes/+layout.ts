import type { PageLoad } from '../../.svelte-kit/types/src/routes/$types';
import { dev } from '$app/environment';
import { injectAnalytics } from '@vercel/analytics/sveltekit';

injectAnalytics({ mode: dev ? 'development' : 'production' });

export const prerender = true;

// @ts-ignore
export const load: PageLoad = ({ url }) => {
	return {
		url: url.pathname
	};
};
