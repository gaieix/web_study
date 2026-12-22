import { registerApplication, start } from 'single-spa';

registerApplication({
  name: 'mf-react',
  app: () => import('./mf-react/mf.jsx'),
  activeWhen: ['/react'],
});

registerApplication({
  name: 'mf-vue',
  app: () => import('./mf-vue/mf.js'),
  activeWhen: ['/vue'],
});

start({ urlRerouteOnly: true });