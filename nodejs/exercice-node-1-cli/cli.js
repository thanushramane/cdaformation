import { readFile } from 'node:fs/promises';

function parseArgs(args) {
  let filePath;
  let uppercase = false;
  for (const arg of args) {
    if (arg === '--uppercase') uppercase = true;
    else if (!filePath) filePath = arg;
  }
  return { filePath, uppercase };
}
function formatContent(content, options) {
  return options.uppercase ? content.toUpperCase() : content;
}
async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!options.filePath) {
    console.error('Usage : node cli.js <fichier> [--uppercase]');
    process.exitCode = 1;
    return;
  }
  try {
    const content = await readFile(options.filePath, 'utf8');
    process.stdout.write(formatContent(content, options));
  } catch (error) {
    if (error.code === 'ENOENT') console.error('Fichier introuvable : ' + options.filePath);
    else console.error('Erreur : ' + error.message);
    process.exitCode = 1;
  }
}
main();
