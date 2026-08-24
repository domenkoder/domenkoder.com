interface Env {
	ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const cookies = request.headers.get('Cookie') ?? '';
		const languageCookie = cookies
			.split(';')
			.map((cookie) => cookie.trim().split('=') as [string, string])
			.find(([name]) => name === 'language')?.[1];
		const prefersSlovenian = languageCookie === 'sl';
		const hasLanguageChoice =
			languageCookie === 'sl' || languageCookie === 'en';

		if (url.pathname === '/' && prefersSlovenian) {
			return Response.redirect(`${url.origin}/sl`, 302);
		}

		if (!hasLanguageChoice && url.pathname === '/') {
			const country = request.headers.get('CF-IPCountry');

			if (country === 'SI') {
				return Response.redirect(`${url.origin}/sl`, 302);
			}
		}

		return env.ASSETS.fetch(request);
	},
};
