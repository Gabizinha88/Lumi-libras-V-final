/**
 * O que este arquivo faz: configura o empacotador Vite para desenvolvimento local (npm run dev)
 * e geração do pacote estático de produção (npm run build) publicado no GitHub Pages.
 * Quem usa: CLI do Vite automaticamente ao rodar os scripts do package.json.
 */
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    // Define o caminho-base dos arquivos estáticos (JS, CSS, imagens e vídeos) no GitHub Pages,
    // pois o site fica publicado na subpasta https://gabizinha88.github.io/Lumi-libras-V-final/
    base: '/Lumi-libras-V-final/',

    // Ativa o suporte ao JSX/Fast Refresh do React 19 e ao compilador nativo do Tailwind CSS v4
    plugins: [react(), tailwindcss()],

    // Cria o atalho '@' apontando para a raiz do projeto em importações TypeScript
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
