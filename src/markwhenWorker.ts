import { parse, Caches } from '@markwhen/parser';

const cache = new Caches();
addEventListener('message', (message) => {
	try {
		const result = parse(message.data.rawTimelineString, cache);
		// Prefer sending a single Timeline (default) to consumers
		// Older consumers expected the full parse result; handle both upstream
		// by sending the default timeline when available.
		// @ts-ignore
		const defaultTimeline = result?.timelines?.default ?? result;
		postMessage(defaultTimeline);
	} catch (e) {
		postMessage({ error: e });
	}
});
