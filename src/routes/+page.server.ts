import { fail } from '@sveltejs/kit';
import { Resend } from 'resend';
import { env } from '$env/dynamic/private';
import type { Actions } from './$types';

const CATEGORIES = new Set(['Traening', 'Ledning', 'Schema', 'Ovrigt']);

function normalizeText(value: FormDataEntryValue | null): string {
	return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export const actions: Actions = {
	default: async ({ request, getClientAddress }) => {
		const formData = await request.formData();

		const category = normalizeText(formData.get('category'));
		const feedback = normalizeText(formData.get('feedback'));
		const name = normalizeText(formData.get('name'));
		const honey = normalizeText(formData.get('club_website'));

		const values = {
			category,
			feedback,
			name
		};

		if (honey.length > 0) {
			return fail(400, { message: 'Ogiltig inmatning.', values });
		}

		if (!CATEGORIES.has(category)) {
			return fail(400, { message: 'Valj en giltig kategori.', values });
		}

		if (feedback.length < 8) {
			return fail(400, { message: 'Skriv minst 8 tecken i feedback-faltet.', values });
		}

		if (feedback.length > 3000 || name.length > 120) {
			return fail(400, { message: 'Texten ar for lang.', values });
		}

		const apiKey = env.RESEND_API_KEY;
		if (!apiKey) {
			console.error('Missing RESEND_API_KEY');
			return fail(500, {
				message: 'Tjansten ar inte konfigurerad an. Kontakta sportskommitten.',
				values
			});
		}

		const toEmail = env.FEEDBACK_TO_EMAIL || 'dangho98@gmail.com';
		const fromEmail = env.FEEDBACK_FROM_EMAIL || 'onboarding@resend.dev';

		const safeName = name || 'Anonym avsandare';
		const safeCategory = escapeHtml(category);
		const safeFeedback = escapeHtml(feedback);
		const safeSender = escapeHtml(safeName);
		const senderIp = escapeHtml(getClientAddress());

		const resend = new Resend(apiKey);

		const { error } = await resend.emails.send({
			from: fromEmail,
			to: toEmail,
			subject: `Ris & Ros: ${category}`,
			html: `
				<h2>Ny feedback fran Ris & Ros-ladan</h2>
				<p><strong>Kategori:</strong> ${safeCategory}</p>
				<p><strong>Avsandare:</strong> ${safeSender}</p>
				<p><strong>IP:</strong> ${senderIp}</p>
				<hr />
				<p style="white-space: pre-wrap;">${safeFeedback}</p>
			`,
			text: [
				'Ny feedback fran Ris & Ros-ladan',
				`Kategori: ${category}`,
				`Avsandare: ${safeName}`,
				`IP: ${getClientAddress()}`,
				'',
				feedback
			].join('\n')
		});

		if (error) {
			console.error('Resend send failed', error);
			return fail(500, {
				message: 'Kunde inte skicka just nu. Forsok igen om en liten stund.',
				values
			});
		}

		return {
			success: true,
			message: 'Tack! Din feedback ar skickad till sportskommitten.',
			values: {
				category,
				feedback: '',
				name: ''
			}
		};
	}
};
