import styled from 'styled-components'

export const Button = styled.button`
	background-color: ${(props) => props.theme.colors.primary};
	border: none;
	padding: 12px 0;
	border-radius: 10px;
	color: #fff;
	cursor: pointer;
	width: 100%;
	margin-top: 10px;
`
export const ButtonRed = styled.button`
	background-color: #e60000;
	border: none;
	padding: 12px 12px;
	border-radius: 10px;
	color: #fff;
	cursor: pointer;
`

export const ButtonGreen = styled.button`
	background-color: #006700;
	border: none;
	padding: 12px 12px;
	border-radius: 10px;
	color: #fff;
	cursor: pointer;
`