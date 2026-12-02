<!-- markdownlint-disable first-line-h1 line-length -->
## 3.7.0

*2026-12-10*

**Added**

- When using the latest version of [Wikiplus](https://www.npmjs.com/package/wikiplus-core), the page information is now retrieved from fired [`mw.hook`](https://www.mediawiki.org/wiki/ResourceLoader/Core_modules#mw.hook)

## 3.6.1

*2026-11-08*

**Fixed**

- Console warning due to missing source map

## 3.6.0

*2026-10-08*

**Fixed**

- Improve the detection of language modes for CodeMirror syntax highlighting

## 3.5.0

*2026-06-21*

**Changed**

- Upgrade [@bhsd/codemirror-mediawiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) to [version 4](https://github.com/bhsd-harry/codemirror-mediawiki/blob/npm/CHANGELOG.md#400)

## 3.4.4

*2026-06-13*

**Changed**

- Enforce [@bhsd/codemirror-mediawiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) version 3 in preparation for the upcoming major version 4

## 3.4.2

*2026-05-20*

**Changed**

- Upgrade dev dependencies, notably [ESLint](https://eslint.org/) to v10

## 3.4.1

*2026-04-02*

**Fixed**

- Fix a potential issue due to arbitrary page titles

## 3.4.0

*2026-02-05*

**Changed**

- The default CDN for loading the [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) library is now https://fastly.jsdelivr.net

## 3.3.1

*2025-12-30*

**Added**

- Allow users to specify the [jsDelivr CDN](https://www.jsdelivr.com/network)

## 3.2.11

*2025-10-22*

**Changed**

- Styles are now combined into the minified JavaScript file

## 3.2.10

*2025-08-24*

**Fixed**

- Do not load the [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) library if [`wgAction`](https://www.mediawiki.org/wiki/Manual:Interface/JavaScript#wgAction) is not `view`

## 3.2.8

*2025-07-04*

**Fixed**

- The [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) library is now cached

## 3.2.7

*2025-06-20*

**Added**

- The CodeMirror instances is [destroyed](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki#destroy) when the Wikiplus editor is closed

## 3.2.6

*2025-06-18*

**Fixed**

- Support the customized CSS mode for [Extension:TemplateStyles](https://www.mediawiki.org/wiki/Extension:TemplateStyles)

## 3.2.2

*2024-05-09*

**Fixed**

- Fix keyboard shortcuts for submission in [Monaco Editor](https://microsoft.github.io/monaco-editor/)

## 3.2.1

*2024-05-05*

**Fixed**

- Fix incompatibility with [jQuery](https://api.jquery.com/jQuery.ajax/#jQuery-ajax-settings-settings) < 3.4, since [v3.1.0](#310)

## 3.2.0

*2024-05-01*

**Changed**

- Alternative highlighting with [Monaco Editor](https://microsoft.github.io/monaco-editor/) is now provided by [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki)

## 3.1.0

*2024-04-19*

**Added**

- Alternative highlighting with [Monaco Editor](https://microsoft.github.io/monaco-editor/)

## 3.0.8

*2024-04-16*

**Fixed**

- The [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) library was sometimes loaded twice when [InPageEdit](https://www.ipe.wiki/) is also installed

## 3.0.7

*2024-03-17*

**Added**

- The version of the [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) library is now customizable by modifying the `cmVersion` key of the global variable `mw.libs.wphl`

## 3.0.5

*2024-03-05*

**Changed**

- `CodeMirror6`, including the preference dialog, is now loaded before editing

## 3.0.3

*2024-02-24*

**Fixed**

- When using the new version of [Wikiplus](https://www.npmjs.com/package/wikiplus-core), the guessing of the highlight mode is improved

## 3.0.2

*2024-02-07*

**Fixed**

- User preference in version 2 is not inherited in version 3

## 3.0.0

*2024-02-06*

First TypeScript version dependent on [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki)
