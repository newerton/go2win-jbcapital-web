import { IBot } from 'jbcapital-common'

export const bot = (state: IBot | null = null, action: any): IBot | null => {
	switch (action.type) {
		case 'bot.Change':
			return action.bot
		default:
			return state
	}
}
