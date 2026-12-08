/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers(){return [{source:'/se-runtime-0.10.4.mjs',headers:[{key:'Access-Control-Allow-Origin',value:'*'},{key:'Cross-Origin-Resource-Policy',value:'cross-origin'}]}];},
};

export default nextConfig;
