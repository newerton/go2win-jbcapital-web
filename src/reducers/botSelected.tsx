export const botSelected = (state: string | null = null, action: any): string | null => {
	switch (action.type) {
		case 'botSelected.Change':
			return action.botSelected
		default:
			return state
	}
}
