// APEX BEE PROOF OF SERVICE — premium one-page landing build.
// Generates dist/index.html from src/landing.mjs. Galleries use only the
// supplied Apex Bee media in assets/media/. The previous immersive
// scene build (src/proof.mjs, assets/proof.*) is retained in the repo
// but no longer built.
import { writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { landingHtml } from './src/landing.mjs';

rmSync('dist', { recursive: true, force: true });
mkdirSync(join('dist', 'assets', 'brand'), { recursive: true });
writeFileSync(join('dist', 'index.html'), landingHtml());
cpSync('assets/landing.css', join('dist', 'assets', 'landing.css'));
cpSync('assets/landing.js', join('dist', 'assets', 'landing.js'));
cpSync('assets/brand/logo-symbol-light.svg', join('dist', 'assets', 'brand', 'logo-symbol-light.svg'));
cpSync('assets/brand/logo-symbol.svg', join('dist', 'assets', 'brand', 'logo-symbol.svg'));
cpSync('assets/brand/favicon.svg', join('dist', 'assets', 'brand', 'favicon.svg'));
cpSync('assets/media', join('dist', 'assets', 'media'), { recursive: true });
console.log('Built APEX BEE PROOF OF SERVICE one-page landing into dist/');
