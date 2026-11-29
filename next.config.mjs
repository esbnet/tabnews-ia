/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Embute o CSS (Tailwind, poucos KB) no <head> em vez de um <link>
    // bloqueante: no 1º acesso o texto pinta sem esperar outra requisição.
    inlineCss: true,
  },
};

export default nextConfig;
