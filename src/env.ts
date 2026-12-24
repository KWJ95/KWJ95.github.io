import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: (input) => {
			if (input === undefined || input === '') return undefined;
			if (typeof input !== 'string') {
				throw new Error('DATABASE_URL must be a string');
			}
			return input;
		}
	}
});
