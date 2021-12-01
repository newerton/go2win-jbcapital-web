import { LOCALES } from '../i18n'

export const locale = (state: string = LOCALES.ENGLISH, action: any): string => {
	switch (action.type) {
		case 'locale.change':
			return action.locale
		default:
			return state
	}
}
