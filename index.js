#!/usr/bin/env node

const path = require('path');
const fs = require('fs');

/**
 * Export configuration paths for consuming packages
 */
module.exports = {
  markdownlintConfig: path.join(__dirname, '.markdownlint.json'),
  markdownlintCli2Config: path.join(__dirname, '.markdownlint-cli2.json'),
  textlintConfig: path.join(__dirname, '.textlintrc.json'),
  prhConfig: path.join(__dirname, 'prh.yml'),

  /**
   * Copy configuration files to target directory
   * @param {string} targetDir - Target directory path
   * @param {object} options - Options for copying
   * @param {boolean} options.overwrite - Whether to overwrite existing files
   */
  copyConfigs: function(targetDir, options = {}) {
    const configs = [
      '.markdownlint.yaml',
      '.markdownlint-cli2.yaml',
      '.textlintrc.json',
      'prh.yml'
    ];

    configs.forEach(config => {
      const source = path.join(__dirname, config);
      const target = path.join(targetDir, config);

      if (!options.overwrite && fs.existsSync(target)) {
        console.log(`Skipping ${config} (already exists)`);
        return;
      }

      fs.copyFileSync(source, target);
      console.log(`Copied ${config} to ${targetDir}`);
    });
  },

  /**
   * Get package.json scripts for lint commands
   */
  getScripts: function() {
    return {
      "lint": "npm run lint:markdownlint && npm run lint:textlint",
      "lint:markdownlint": "markdownlint-cli2 '**/*.md' '#node_modules'",
      "lint:textlint": "textlint '**/*.md'",
      "lint:fix": "npm run lint:markdownlint:fix && npm run lint:textlint:fix",
      "lint:markdownlint:fix": "markdownlint-cli2 '**/*.md' '#node_modules' --fix",
      "lint:textlint:fix": "textlint '**/*.md' --fix"
    };
  }
};
