import adapter from '@sveltejs/adapter-static';

// When deploying to GitHub Pages the repo name becomes the base path.
// BASE_PATH overrides it, for the preview copy served under /v2.
const base =
	process.env.BASE_PATH ??
	(process.env.GITHUB_REPOSITORY ? '/' + process.env.GITHUB_REPOSITORY.split('/')[1] : '');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		adapter: adapter({ fallback: '404.html' }),
		paths: { base }
	}
};

export default config;
