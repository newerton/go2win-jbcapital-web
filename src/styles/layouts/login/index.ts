import styled from 'styled-components'

import { darken, lighten } from 'polished'

export const Container = styled.div`
	margin-top: 1.25rem;

	display: flex;

	justify-content: center;

	align-items: center;

	form {
		display: flex;

		flex-direction: column;

		gap: 1px;

		width: 350px;

		input {
			border: none;

			border-bottom: 1px solid #eee;

			background-color: #FFFFFF;

			color: #000000;

			padding: 7px 4px;
		}

		label {
			color: black;
		}
	}
`

export const LoginLogo = styled.div`
	margin-bottom: 1.25rem;

	img {
		height: 150px;
	}
`

export const LoginTitle = styled.h1`
	font-weight: bold;
`

export const LoginMessage = styled.h4`
	font-weight: 500;

	font-size: 30px;

	color: #8c8c8c;

	margin-bottom: 1rem;
`

// export const LoginSubmit = styled.button`
// 	background-color: ${(props) => props.theme.colors.primary};
// 	border: none;
// 	padding: 10px 0;
// 	color: #fff;
// 	border-radius: 4px;
// 	transition: all 0.2s ease-in;
// 	outline: none;
// 	margin-top: 25px;
// 	width: 100%;

// 	&:focus {
// 		outline: none;
// 	}

// 	&:hover {
// 		background-color: ${(props) => darken(0.1, props.theme.colors.primary)};
// 	}
// `

export const LoginSubmit = styled.button`
	background-color: ${(props) => props.theme.colors.secondary};
	border: none;
	padding: 10px 40px;
	text-decoration: none;
	border-radius: 10px;
	color: #fff;
	cursor: pointer;
	width: 100%;
	margin-top: 10px;
	transition: all 0.2s;
	font-size: 1rem;
	font-weight: bold;
	height: auto;

	&:hover {
		background-color: ${(props) => lighten(0.05, props.theme.colors.secondary)};
	}
`

export const LoginSubmitBox = styled.div`
	margin-top: 0.1rem;
`

export const LoginRegister = styled.div`
	margin-top: 20px;

	display: flex;

	justify-content: center;

	a {
		margin-top: 10px;

		font-size: 14px;

		color: #8c8c8c;

		transition: all 0.2s ease-in;

		&:hover {
			color: ${darken(0.2, '#8c8c8c')};

			text-decoration: none;
		}
	}
`

export const ErrorContainer = styled.div`
	margin-top: 3px;

	height: 35px;

	p {
		color: red;
	}
`

export const LoginField = styled.div`
	display: flex;

	flex-direction: column;

`
