import styled from 'styled-components'

export const Container = styled.div`
	display: flex;
	flex-direction: column;
	gap: 10px;
`

export const Content = styled.div`
	display: flex;
	gap: 20px;
	justify-content: space-between;
`

export const Title = styled.h1`
	font-size: 1.65rem;
	margin-bottom: 1rem;
`

export const Item = styled.div`
	display: flex;
	flex-direction: column;
	gap: 25px;
	align-items: center;
`

export const TitleGroup = styled.div`
	display: flex;
	align-items: center;
	gap: 15px;
`

export const TitleItem = styled.h3`
	font-size: 1rem;
	color: #fff;
	background-color: #000;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 35px;
	width: 35px;
	border-radius: 50%;
`

export const TitleText = styled.h3`
	font-size: 1rem;
`

export const ImgLink = styled.a`
	:hover {
		text-decoration: none;
	}

	:focus {
		outline: 0;
	}
`

export const Img = styled.img`
	width: 170px;
	cursor: pointer;
`

export const QRCodeImg = styled.img`
	width: 200px;
`

export const UsdtImg = styled.img`
	width: 120px;
`

export const Input = styled.input``

export const ButtonSubmit = styled.button``

export const ItemForm = styled.div``
