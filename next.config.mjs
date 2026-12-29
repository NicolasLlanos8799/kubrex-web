/** @type {import('next').NextConfig} */
export default {
  outputFileTracingIncludes: { "/crm": ["./crm/index.html"] },
  async redirects() {
    return ["/admin", "/profesor"].map((source) => ({ source, destination: "/crm", permanent: false }));
  },
};
