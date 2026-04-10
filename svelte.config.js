import adapter from '@sveltejs/adapter-static';

const isProduction = process.env.NODE_ENV === 'production';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			fallback: '404.html'
		}),
		paths: {
			base: isProduction ? '/InSoft3' : ''
		},
		prerender: {
			handleHttpError: 'warn'
		}
	}
};

export default config;
