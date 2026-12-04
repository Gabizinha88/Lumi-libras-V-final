/**
 * O que este arquivo faz: ponto de entrada da aplicação React (Single Page Application - SPA);
 * carrega os estilos globais e monta o componente raiz <App /> dentro da <div id="root"> do index.html.
 * Quem usa: index.html (carregado automaticamente pelo Vite).
 */
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// API createRoot do React 19: inicializa a árvore de componentes no elemento #root do DOM
createRoot(document.getElementById('root')!).render(<App />);
