import { registerHooks } from 'node:module';

registerHooks({
    resolve(specifier, context, nextResolve) {
        if (specifier.includes('?raw')) {
            return {
                url: new URL(specifier, context.parentURL).href,
                format: 'module',
                shortCircuit: true,
            };
        }
        return nextResolve(specifier, context);
    },
    load(url, context, nextLoad) {
        if (url.includes('?raw')) {
            return {
                format: 'module',
                source: `
          import { readFileSync } from 'fs';
          import { fileURLToPath } from 'url';
          const content = readFileSync(new URL('${url.replace('?raw', '')}'), 'utf8');
          export default content;
        `,
                shortCircuit: true,
            };
        }
        return nextLoad(url, context);
    },
});
