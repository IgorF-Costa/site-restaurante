// Publica o site: gera a pasta dist/ e a manda para o galho gh-pages, que e o que o GitHub Pages serve.
// Roda com: npm run publicar
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, cpSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const raiz = import.meta.dirname;
// o npm no Windows e um .cmd e so roda por dentro do shell; o git e um programa de verdade e nao pode
// passar pelo shell, senao a mensagem do commit se parte em pedacos nos espacos
const roda = (cmd, args, cwd) =>
  execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: cmd === 'npm' && process.platform === 'win32' });

console.log('1/3 gerando o site...');
roda('npm', ['run', 'build'], raiz);

const url = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: raiz, encoding: 'utf8' }).trim();
const pasta = mkdtempSync(join(tmpdir(), 'publicar-'));

try {
  console.log('2/3 preparando os arquivos...');
  cpSync(join(raiz, 'dist'), pasta, { recursive: true });
  writeFileSync(join(pasta, '.nojekyll'), '');

  roda('git', ['init', '-b', 'gh-pages', '-q'], pasta);
  roda('git', ['config', 'user.name', 'Igor Costa'], pasta);
  roda('git', ['config', 'user.email', 'IgorF-Costa@users.noreply.github.com'], pasta);
  roda('git', ['add', '-A'], pasta);
  roda('git', ['-c', 'commit.gpgsign=false', 'commit', '-q', '-m', 'Site publicado'], pasta);

  console.log('3/3 subindo para o GitHub...');
  roda('git', ['push', '--force', '-q', url, 'gh-pages'], pasta);
  console.log('pronto: https://igorf-costa.github.io/site-restaurante/');
} finally {
  rmSync(pasta, { recursive: true, force: true });
}
