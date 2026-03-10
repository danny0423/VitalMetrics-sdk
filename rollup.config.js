import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

const isDev = process.env.NODE_ENV !== 'production';

export default [
  {
    input: 'src/index.ts',
    output: {
      file: 'dist/sdk.esm.js',
      format: 'esm',
      sourcemap: isDev,
    },
    plugins: [
      resolve({ browser: true }),
      commonjs(),
      typescript({ tsconfig: './tsconfig.json' }),
      !isDev && terser(),
    ].filter(Boolean),
  },
  {
    input: 'src/index.ts',
    output: {
      file: 'dist/sdk.js',
      format: 'iife',
      name: 'VitalMetrics',
      sourcemap: isDev,
    },
    plugins: [
      resolve({ browser: true }),
      commonjs(),
      typescript({ tsconfig: './tsconfig.json' }),
      !isDev && terser(),
    ].filter(Boolean),
  },
];