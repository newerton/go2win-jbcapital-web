import styled from 'styled-components'

export const Container = styled.div`
	grid-area: 'header';
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: 10px;
	padding: 24px 18px;
	-webkit-box-shadow: 0px 2px 25px -1px rgba(0, 0, 0, 0.06);
	-moz-box-shadow: 0px 2px 25px -1px rgba(0, 0, 0, 0.06);
	box-shadow: 0px 2px 25px -1px rgba(0, 0, 0, 0.06);
`

export const UserName = styled.h3`
	font-size: 15px;
	color: #000;
	margin: 0;
	cursor: pointer;
`
export const UserButton = styled.button`
	border: none;
	background: none;
	display: flex;
	gap: 6px;
	align-items: center;
	outline: none;

	:active {
		outline: 0;
	}

	:focus {
		outline: 0;
	}
`

export const ButtonNotification = styled.button`
	border: none;
	background: none;

	:focus {
		outline: 0;
	}
`

export const Notification = styled.div`
	background-color: #202024;
	border-radius: 5px;
	position: absolute;
	right: 170px;
	top: 70px;
	width: 448px;
	display: block;

	:before {
		content: '';
		position: absolute;
		top: -8px;
		right: 10px;
		transform: translateX(-50%);
		width: 0px;
		height: 0px;
		border-style: solid;
		border-width: 0px 7.5px 8px;
		border-color: transparent transparent rgb(41, 41, 46);
		z-index: 2;
	}
`

export const NHeader = styled.header`
	display: flex;
	padding: 18px 20px;
	background-color: rgb(41, 41, 46);
	border-radius: 5px 5px 0px 0px;
`

export const NHeaderTitle = styled.h3`
	color: #eee;
	font-size: 18px;
`

export const NBody = styled.div`
	padding: 10px 25px;
`

export const ValueBTC = styled.h3`
	margin: 0;
	font-size: 18px;
`