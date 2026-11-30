import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const skillsDir = join(root, "skills");
const inventoryPath = join(root, "AGENT_SKILLS_INVENTORY.md");
const changelogPath = join(root, "CHANGELOG.md");
const errors = [];
const names = new Set();

function fail(message) {
  errors.push(message);
}

function readFrontmatter(source, relativePath) {
  const match = source.match(/^---\\r?\\n([\\s\\S]*?)\\r?\\n---(?:\\r?\\n|$)/);
  if (!match) {
    fail(`${relativePath}: frontmatter YAML ausente ou não delimitado`);
    return null;
  }
  return match[1];
}

function field(frontmatter, key) {
  const lines = frontmatter.split(/\\r?\\n/);
  const index = lines.findIndex((line) => new RegExp(`^${key}\\s*:`).test(line));
  if (index < 0) return null;
  const first = lines[index].replace(new RegExp(`^${key}\\s*:\\s*`), "");
  const valueLines = [first];
  for (let i = index + 1; i < lines.length; i += 1) {
    if (/^[A-Za-z0-9_-]+\\s*:/.test(lines[i])) break;
    valueLines.push(lines[i]);
  }
  return valueLines.join(" ").replace(/[>|-]/g, " ").trim();
}

const entries = (await readdir(skillsDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && entry.name.startsWith("mestre-rpg-"))
  .sort((a, b) => a.name.localeCompare(b.name));

if (entries.length === 0) fail("Nenhuma skill exclusiva encontrada.");

for (const entry of entries) {
  const relativePath = `skills/${entry.name}/SKILL.md`;
  let source;
  try {
    source = await readFile(join(skillsDir, entry.name, "SKILL.md"), "utf8");
  } catch {
    fail(`${relativePath}: arquivo ausente ou ilegível`);
    continue;
  }

  const frontmatter = readFrontmatter(source, relativePath);
  if (!frontmatter) continue;

  const name = field(frontmatter, "name");
  const description = field(frontmatter, "description");
  const license = field(frontmatter, "license");
  const version = frontmatter.match(/^  version:\\s*["']?([0-9]+\\.[0-9]+)["']?\\s*$/m)?.[1];

  if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
    fail(`${relativePath}: campo name ausente ou fora de kebab-case`);
  } else {
    if (name !== entry.name) fail(`${relativePath}: name "${name}" não corresponde à pasta`);
    if (names.has(name)) fail(`${relativePath}: name duplicado "${name}"`);
    names.add(name);
  }

  if (!description || description.length < 25) {
    fail(`${relativePath}: description ausente ou curta demais para orientar a invocação`);
  }
  if (!["MIT", "CC-BY-4.0"].includes(license)) {
    fail(`${relativePath}: licença ausente ou não reconhecida: ${license ?? "(vazia)"}`);
  }
  if (!version) fail(`${relativePath}: metadata.version deve seguir major.minor`);
  if (source.trim().length === 0) fail(`${relativePath}: conteúdo vazio`);
}

let inventory = "";
try {
  inventory = await readFile(inventoryPath, "utf8");
} catch {
  fail("AGENT_SKILLS_INVENTORY.md ausente ou ilegível.");
}

for (const name of names) {
  if (!inventory.includes(`\`${name}\``)) {
    fail(`AGENT_SKILLS_INVENTORY.md não lista ${name}`);
  }
}

try {
  const changelog = await readFile(changelogPath, "utf8");
  if (!/^## \\[Unreleased\\]/m.test(changelog)) {
    fail("CHANGELOG.md não contém a seção [Unreleased].");
  }
} catch {
  fail("CHANGELOG.md ausente ou ilegível.");
}

if (errors.length > 0) {
  console.error(`Validação reprovada: ${errors.length} problema(s).`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validação aprovada: ${entries.length} skills exclusivas, nomes únicos, frontmatter, licenças, versões e inventário conferidos.`);
}
