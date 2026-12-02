/**
 * @name Wikiplus-highlight Wikiplus编辑器的CodeMirror语法高亮扩展
 * @author Bhsd <https://github.com/bhsd-harry>
 * @license GPL-3.0-or-later
 */
import {CDN, compareVersion} from '@bhsd/browser';
import {renderEditor} from './core';
import STYLE from '../styles.css';

declare namespace mediaWiki.libs {
	// oxlint-disable-next-line no-unused-vars
	let wphl: {version?: string, cmVersion?: string, monacoVersion?: string, CDN?: string} | undefined;
}

declare interface PageInfo {
	pageName: string;
	contentModel?: string;
}

declare const $VERSION: string;

const selector = '#Wikiplus-Quickedit, #Wikiplus-Setting-Input',
	instances = new WeakMap<HTMLTextAreaElement, true>();

const render = ($dialog: JQuery<HTMLElement | HTMLElement[]>, pageName?: string, contentModel?: string): void => {
	const [added] = $dialog.find<HTMLTextAreaElement>(selector);
	if (added && !instances.has(added)) {
		instances.set(added, true);
		void renderEditor(added, added.id === 'Wikiplus-Setting-Input', pageName, contentModel);
	}
};

const destroy = ($dialog: JQuery<HTMLElement | HTMLElement[]>): void => {
	const removed = $dialog.find<HTMLTextAreaElement>(selector)[0]!,
		instance = CodeMirror6.instances.get(removed);
	CodeMirror6.instances.delete(removed);
	instance?.destroy();
};

(async () => {
	if (!mw.config.get('wgIsArticle') || mw.config.get('wgAction') !== 'view') {
		return;
	}
	const {libs} = mediaWiki,
		{wphl} = libs;
	if (!wphl?.version) {
		const version = $VERSION;
		libs.wphl = {version, ...wphl}; // 开始加载

		// 路径
		const cmVersion = String(libs.wphl.cmVersion),
			MW_CDN = `npm/@bhsd/codemirror-mediawiki@${
				compareVersion(cmVersion, '4') ? cmVersion : 4
			}/dist/wiki.min.js`;

		if (typeof CodeMirror6 !== 'function') {
			await $.ajax(`${wphl?.CDN || CDN}/${MW_CDN}`, {dataType: 'script', cache: true});
		}
		Object.assign(CodeMirror6!, {
			CDN: wphl?.CDN,
			monacoVersion: wphl?.monacoVersion,
		});

		// 监视 Wikiplus 编辑框
		const observer = new MutationObserver(records => {
			render($(records.flatMap(({addedNodes}) => [...addedNodes as Iterable<HTMLElement>])));
			destroy($(records.flatMap(({removedNodes}) => [...removedNodes as Iterable<HTMLElement>])));
		});
		observer.observe(document.body, {childList: true});
		mw.hook('wikiplus.quickEdit.close').add(($dialog: JQuery<HTMLElement>) => {
			destroy($dialog);
		});
		mw.hook('wikiplus.quickEdit.open')
			.add(($dialog: JQuery<HTMLElement>, {pageName, contentModel}: PageInfo) => {
				render($dialog, pageName, contentModel);
			});

		mw.loader.addStyleTag(STYLE);
	}
})();
