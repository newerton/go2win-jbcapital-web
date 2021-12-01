import * as yup from 'yup'

interface IValidations {
	exchangeName: string

	symbol: string

	side: string

	type: string

	amount: string

	price: string

	token: string
}

export const validations = yup.object().shape({
	exchangeName: yup.string().required(),

	symbol: yup.string().required(),

	side: yup.string().required(),

	type: yup.string().required(),

	amount: yup.string().required(),

	price: yup.string().required(),

	token: yup
		.string()
		.matches(/^\d{6}$/, 'Token Inválido')
		.required(),
})

export const values = {
	exchangeName: '',

	symbol: 'btc',

	side: 'sell',

	type: 'market',

	amount: '',

	price: '',

	token: '',
}
