/** @type {import('next').NextConfig} */
export default {
  outputFileTracingIncludes: { "/crm": ["./crm/index.html"] },
  async redirects() {
    return [{ source: "/admin", destination: "/crm", permanent: false }];
  },
};
