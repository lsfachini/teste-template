import * as fs from 'node:fs';
import * as os from 'node:os';
import { exec, newTask } from './task';

const BASE_URL = Bun.env.VITE_BASE_URL;

if (!BASE_URL) {
  console.error('❌  VITE_BASE_URL not found in .env');
  process.exit(1);
}

const graphqlPath = './src/app/data/graphql';
const generatedPath = `${graphqlPath}/generated`;
const indexPath = `${generatedPath}/index.ts`;

const cleanSchema = newTask('Clean schema', `bunx rimraf ${graphqlPath}/schema.json`);
const cleanGeneratedFolder = newTask('Clean generated folder', `bunx rimraf ${generatedPath}`);
const downloadSchema = newTask(
  'Download schema',
  `bunx get-graphql-schema ${BASE_URL} > ${graphqlPath}/schema.json --json`,
);
const generateSchema = newTask('Generating schema', 'bunx graphql-codegen --config codegen.yml');
const lintFiles = newTask(
  'Lint files',
  `bunx biome check --write --unsafe ${graphqlPath}/base-schema.ts ${graphqlPath}/**/*.ts`,
);

const writeIndexFile = () => {
  const paths = fs.readdirSync(generatedPath).filter((path) => !path.includes('index'));

  fs.writeFileSync(indexPath, '');
  for (const path of paths) {
    fs.appendFileSync(indexPath, `export * from './${path.replace('.ts', '')}';${os.EOL}`);
  }
};

(async () => {
  await exec(cleanSchema);
  await exec(cleanGeneratedFolder);
  await exec(downloadSchema);
  await exec(generateSchema);
  await exec(lintFiles);
  writeIndexFile();
})();
