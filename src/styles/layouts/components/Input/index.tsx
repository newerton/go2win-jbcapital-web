import styled from 'styled-components'

import { Field, ErrorMessage } from 'formik'

export const CustomField = styled(Field)`
	width: 100%;

	border: 1px solid #eee;

	border-radius: 3px;

	padding: 6px 10px;

	::placeholder {
		color: red;
	}
`

export const ContainerError = styled.div`
	height: 15px;
`

export const CustomError = styled(ErrorMessage)`
	color: red;

	font-size: 16px;

	padding-top: 5px;
`

export const Label = styled.label`
	font-size: 15px;

	color: #8c8c8c;
`

export const Form = styled.div`
	display: flex;

	flex-direction: column;

	gap: 25px;
`

export const FormRow = styled.div`
	display: flex;

	flex-direction: column;

	gap: 4px;
`

export const FormSubmit = styled.button`
	background-color: ${(props) => props.theme.colors.primary};

	border: none;

	padding: 18px 0;

	border-radius: 5px;

	color: #fff;

	cursor: pointer;

	width: 100%;

	text-align: center;

	:focus {
		outline: 0;
	}
`
export const FormSubmitOrder = styled.button`
	background-color: ${(props) => props.theme.colors.primary};

	border: none;

	padding: 10px 0;

	border-radius: 5px;

	color: #fff;

	cursor: pointer;

	width: 100%;

	text-align: center;

	:focus {
		outline: 0;
	}
`
export const FormSubmitInvite = styled.button`
	background-color: ${(props) => props.theme.colors.primary};

	border: none;

	padding: 10px 0;

	border-radius: 5px;

	color: #fff;

	cursor: pointer;

	width: 100px;

	text-align: center;

	:focus {
		outline: 0;
	}
`