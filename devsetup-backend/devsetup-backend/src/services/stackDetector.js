'use strict';

/**
 * Detects the technology stack from a repository URL or file manifest.
 *
 * In a real implementation this would:
 *  1. Clone the repo to a temp dir
 *  2. Scan for marker files (go.mod, package.json, requirements.txt, …)
 *  3. Return a rich descriptor
 *
 * Here we provide a deterministic simulation that covers all supported stacks
 * and can be swapped for real filesystem inspection without changing the
 * calling code.
 */

const STACK_MARKERS = {
  go:     ['go.mod', 'go.sum', 'main.go'],
  node:   ['package.json', 'yarn.lock', 'pnpm-lock.yaml', 'package-lock.json'],
  python: ['requirements.txt', 'setup.py', 'pyproject.toml', 'Pipfile'],
  rust:   ['Cargo.toml', 'Cargo.lock'],
  java:   ['pom.xml', 'build.gradle', 'gradlew'],
  ruby:   ['Gemfile', 'Gemfile.lock', '.ruby-version'],
  php:    ['composer.json', 'composer.lock'],
};

const STACK_TOOLS = {
  go:     ['go 1.22', 'make', 'docker'],
  node:   ['node 20.x', 'npm', 'docker'],
  python: ['python 3.12', 'pip', 'poetry', 'docker'],
  rust:   ['rustup', 'cargo', 'docker'],
  java:   ['jdk 21', 'maven', 'docker'],
  ruby:   ['ruby 3.3', 'bundler', 'docker'],
  php:    ['php 8.3', 'composer', 'docker'],
  unknown:['docker'],
};

const STACK_ENV_VARS = {
  go:     ['GOPATH=/home/user/go', 'CGO_ENABLED=0', 'GOOS=linux'],
  node:   ['NODE_ENV=development', 'NPM_CONFIG_LOGLEVEL=warn'],
  python: ['PYTHONDONTWRITEBYTECODE=1', 'PYTHONUNBUFFERED=1'],
  rust:   ['RUST_LOG=info', 'CARGO_HOME=/home/user/.cargo'],
  java:   ['JAVA_HOME=/usr/lib/jvm/java-21-openjdk', 'MAVEN_OPTS=-Xmx512m'],
  ruby:   ['BUNDLE_PATH=vendor/bundle', 'RAILS_ENV=development'],
  php:    ['COMPOSER_ALLOW_SUPERUSER=1'],
  unknown:[],
};

/**
 * Simulate detecting the stack from a repo URL.
 * Uses simple heuristics on the URL string; replace with real FS scan in prod.
 *
 * @param {string} repoUrl
 * @param {string} [hint]  projectType hint from user ('auto' = no hint)
 * @returns {{ stack: string, tools: string[], envVars: string[], confidence: string }}
 */
function detectStack(repoUrl, hint = 'auto') {
  if (hint && hint !== 'auto') {
    return buildResult(hint);
  }

  const url = repoUrl.toLowerCase();

  // Very naive URL-based heuristics (replace with file scan)
  if (url.includes('gin-gonic') || url.includes('-go') || url.endsWith('.go') || url.includes('/go-'))  return buildResult('go');
  if (url.includes('express') || url.includes('next') || url.includes('react') || url.includes('node')) return buildResult('node');
  if (url.includes('django') || url.includes('flask') || url.includes('fastapi') || url.includes('py')) return buildResult('python');
  if (url.includes('cargo')  || url.includes('rust') || url.includes('-rs'))  return buildResult('rust');
  if (url.includes('spring') || url.includes('java') || url.includes('maven')) return buildResult('java');
  if (url.includes('rails')  || url.includes('ruby') || url.includes('sinatra')) return buildResult('ruby');
  if (url.includes('laravel')|| url.includes('symfony')|| url.includes('php')) return buildResult('php');

  // Fallback: pick based on first char of repo name (deterministic, avoids pure random)
  const repoName = repoUrl.split('/').pop() || '';
  const code = repoName.charCodeAt(0) % 7;
  const stacks = Object.keys(STACK_TOOLS);
  return buildResult(stacks[code] || 'node');
}

function buildResult(stack) {
  const s = STACK_TOOLS[stack] ? stack : 'unknown';
  return {
    stack:      s,
    tools:      [...STACK_TOOLS[s]],
    envVars:    [...STACK_ENV_VARS[s]],
    markers:    STACK_MARKERS[s] || [],
    confidence: s === 'unknown' ? 'low' : 'high',
  };
}

module.exports = { detectStack, STACK_TOOLS, STACK_ENV_VARS };
