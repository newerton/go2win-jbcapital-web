import { IBot } from 'mondvision-common'

export const bot = (state: IBot | null = null, action: any): IBot | null => {
	switch (action.type) {
		case 'bot.Change':
			return action.bot
		default:
			return state
	}
}
