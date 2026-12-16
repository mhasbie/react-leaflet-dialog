import esbuild from 'rollup-plugin-esbuild';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

const input = 'src/index.js';
const external = [
	'react',
	'react-dom',
	'react/jsx-runtime',
	'leaflet',
	'react-leaflet',
	'leaflet-dialog',
];

const banner = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} */`;

// The dialog CSS lives in the leaflet-dialog dependency rather than in
// src/, so resolve and load it here; injectCss below then inlines it at
// runtime (mirroring the previous webpack style-loader behavior).
function leafletDialogCss() {
	return {
		name: 'leaflet-dialog-css',
		resolveId(id) {
			if (id === 'leaflet-dialog/Leaflet.Dialog.css') {
				return path.join(root, 'node_modules/leaflet-dialog/Leaflet.Dialog.css');
			}
			return null;
		},
		load(id) {
			if (id.endsWith('Leaflet.Dialog.css')) {
				return readFileSync(id, 'utf8');
			}
			return null;
		},
	};
}

// Inject CSS at runtime so importing the package applies the dialog styles
// (mirrors the previous webpack style-loader behavior).
function injectCss() {
	return {
		name: 'inject-css',
		transform(code, id) {
			if (!id.endsWith('.css')) return null;
			const css = JSON.stringify(code);
			return {
				code:
					`const css = ${css};\n` +
					`if (typeof document !== 'undefined') {\n` +
					`  const style = document.createElement('style');\n` +
					`  style.setAttribute('data-react-leaflet-dialog', '');\n` +
					`  style.textContent = css;\n` +
					`  document.head.appendChild(style);\n` +
					`}\n` +
					`export default css;\n`,
				map: { mappings: '' },
			};
		},
	};
}

const esbuildPlugin = esbuild({
	include: /\.[jt]sx?$/,
	exclude: /node_modules/,
	sourceMap: true,
	minify: false,
	jsx: 'transform',
	jsxFactory: 'React.createElement',
	jsxFragment: 'React.Fragment',
	target: 'es2018',
});

export default {
	input,
	external,
	plugins: [leafletDialogCss(), injectCss(), esbuildPlugin],
	output: [
		{
			file: 'dist/index.js',
			format: 'es',
			sourcemap: true,
			banner,
		},
		{
			file: 'dist/index.cjs',
			format: 'cjs',
			sourcemap: true,
			banner,
			exports: 'named',
		},
	],
};
