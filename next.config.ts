import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';
 
const nextConfig: NextConfig = {
    webpack: (config) => {
    config.resolve.alias['@/shared'] = path.join(__dirname, 'src/shared');
    config.resolve.alias['@/widgets'] = path.join(__dirname, 'src/widgets');
    config.resolve.alias['@/features'] = path.join(__dirname, 'src/features');
    config.resolve.alias['@/entities'] = path.join(__dirname, 'src/entities');
    return config;
  },
};
 
const withNextIntl = createNextIntlPlugin('./src/shared/lib/i18n/request.ts');
export default withNextIntl(nextConfig);