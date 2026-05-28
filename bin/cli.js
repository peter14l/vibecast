#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import readline from 'readline';

const CONFIG_FILE = '.vibecastrc';

// Read config helper
function getConfig() {
  const configPath = path.join(process.cwd(), CONFIG_FILE);
  if (!fs.existsSync(configPath)) {
    console.error(`\x1b[31mError: ${CONFIG_FILE} not found. Please run 'npx vibecast init' first.\x1b[0m`);
    process.exit(1);
  }
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (err) {
    console.error(`\x1b[31mError reading ${CONFIG_FILE}: ${err.message}\x1b[0m`);
    process.exit(1);
  }
}

// Get last git commit details
function getGitDetails() {
  try {
    const commitMsg = execSync('git log -1 --pretty=%B', { encoding: 'utf8' }).trim();
    const commitDiff = execSync('git show HEAD', { encoding: 'utf8' });
    return { commitMsg, commitDiff };
  } catch (err) {
    console.warn('\x1b[33mWarning: Could not retrieve git commit details. Make sure this is a git repo and has at least one commit.\x1b[0m');
    return { commitMsg: 'Manual trigger', commitDiff: '' };
  }
}

// Prompt user for vibe
function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => rl.question(query, (ans) => {
    rl.close();
    resolve(ans);
  }));
}

// Init Command
function handleInit() {
  console.log('\x1b[36mInitializing VibeCast in this project...\x1b[0m');

  // 1. Create .vibecastrc
  const configPath = path.join(process.cwd(), CONFIG_FILE);
  if (!fs.existsSync(configPath)) {
    const randomKey = 'vc_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const defaultConfig = {
      apiKey: randomKey,
      serverUrl: 'http://localhost:3000'
    };
    fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2), 'utf8');
    console.log(`\x1b[32m✔ Created ${CONFIG_FILE} with a default configuration.\x1b[0m`);
  } else {
    console.log(`\x1b[33mℹ ${CONFIG_FILE} already exists.\x1b[0m`);
  }

  // 2. Setup Git post-commit hook
  const gitDir = path.join(process.cwd(), '.git');
  if (fs.existsSync(gitDir)) {
    const hooksDir = path.join(gitDir, 'hooks');
    if (!fs.existsSync(hooksDir)) {
      fs.mkdirSync(hooksDir, { recursive: true });
    }
    
    const postCommitPath = path.join(hooksDir, 'post-commit');
    // For Git on Windows, post-commit must be executable via bash (which is bundled with Git)
    // We write a POSIX shell script calling 'npx vibecast trigger --silent'
    const hookContent = `#!/bin/sh\n# VibeCast Git Hook\nnpx @peter14l/vibecast trigger --silent\n`;
    
    fs.writeFileSync(postCommitPath, hookContent, { mode: 0o755, encoding: 'utf8' });
    console.log('\x1b[32m✔ Registered Git post-commit hook successfully.\x1b[0m');
  } else {
    console.log('\x1b[33mℹ No .git folder found. Skipping git hook installation.\x1b[0m');
  }
}

// Trigger Command
async function handleTrigger(options = {}) {
  const config = getConfig();
  const { commitMsg, commitDiff } = getGitDetails();

  let vibe = '';
  if (!options.silent) {
    console.log('\x1b[35m⚡ VibeCast: Share your building journey! ⚡\x1b[0m');
    console.log(`Last Commit: "${commitMsg}"`);
    vibe = await askQuestion('\x1b[36mWhat is your current developer vibe? (e.g. excited to ship, tired but fixed it): \x1b[0m');
  } else {
    vibe = 'Automated commit sync';
  }

  console.log('\x1b[36mSending draft request to VibeCast backend...\x1b[0m');

  try {
    const payload = {
      commit_msg: commitMsg,
      commit_diff: commitDiff,
      vibe: vibe,
    };

    const response = await fetch(`${config.serverUrl}/api/drafts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-vibecast-api-key': config.apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      console.log('\x1b[32m✔ Successfully sent to draft queue. Check your VibeCast console!\x1b[0m');
    } else {
      const errData = await response.json().catch(() => ({}));
      console.error(`\x1b[31mFailed to submit draft: ${response.statusText} (${errData.error || 'No explanation'})\x1b[0m`);
    }
  } catch (err) {
    console.error(`\x1b[31mError connecting to VibeCast daemon at ${config.serverUrl}: ${err.message}\x1b[0m`);
    console.log('\x1b[33mEnsure your VibeCast API/daemon server is running locally.\x1b[0m');
  }
}

// Main Command Router
const args = process.argv.slice(2);
const command = args[0];

if (command === 'init') {
  handleInit();
} else if (command === 'trigger') {
  const silent = args.includes('--silent');
  handleTrigger({ silent });
} else {
  console.log(`
\x1b[35m=== VibeCast CLI ===\x1b[0m
Usage:
  npx @peter14l/vibecast init        - Set up config file & git hooks
  npx @peter14l/vibecast trigger     - Get last commit details & draft a post
  `);
}
