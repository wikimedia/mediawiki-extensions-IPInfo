'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );
const globals = require( 'globals' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	modules: [ 'modules/**' ],
	tests: [ 'tests/qunit/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		'vendor/',

		// Language files written automatically by TranslateWiki
		'i18n/**/*.json',
		'!i18n/**/en.json',
		'!i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.modules,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-done-fail': 'warn'
		}
	},

	// QUnit tests
	{
		files: rootDirs.tests,
		extends: [ wikimedia( 'server', 'jquery', 'mediawiki', 'qunit' ) ],
		languageOptions: {
			globals: {
				...globals.browser,
				sinon: 'readonly'
			}
		},
		rules: {
			'compat/compat': 'off',
			'qunit/no-loose-assertions': 'warn',
			'no-jquery/no-done-fail': 'warn'
		}
	}
] );
