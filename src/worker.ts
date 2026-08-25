interface Env {
	ASSETS: { fetch: (request: Request) => Promise<Response> };
}

type CloudflareRequest = Request & {
	cf?: {
		country?: string;
	};
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const cookies = request.headers.get('Cookie') ?? '';
		const languageCookie = cookies
			.split(';')
			.map((cookie) => cookie.trim().split('=') as [string, string])
			.find(([name]) => name === 'language')?.[1]
			?.toLowerCase();
		const prefersSlovenian = languageCookie === 'sl';
		const hasLanguageChoice =
			languageCookie === 'sl' || languageCookie === 'en';

		if (url.pathname === '/' && prefersSlovenian) {
			return Response.redirect(`${url.origin}/sl`, 302);
		}

		if (!hasLanguageChoice && url.pathname === '/') {
			const countryFromCf = (request as CloudflareRequest).cf?.country;
			const countryFromHeader = request.headers.get('cf-ipcountry');
			const country = (countryFromCf ?? countryFromHeader ?? '').toUpperCase();
			const acceptLanguage =
				request.headers.get('accept-language')?.toLowerCase() ?? '';

			if (country === 'SI' || acceptLanguage.includes('sl')) {
				return Response.redirect(`${url.origin}/sl`, 302);
			}
		}

		return env.ASSETS.fetch(request);
	},
};
