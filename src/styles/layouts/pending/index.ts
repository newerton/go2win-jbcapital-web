import styled from 'styled-components'

import { lighten } from 'polished'

import { IPlans } from './../../types/plans'
export const ContainerPending = styled.div`
	margin-top: 2%;

	display: flex;

	justify-content: center;

	align-items: center;

	form {
		display: flex;

		flex-direction: column;

		gap: 3px;

		width: auto;

		input {
			border: none;

			width: 10rem;

			border-bottom: 1px solid #eee;

			background-color: #000000;

			color: #FFFFFF;

			padding: 7px 4px;
		}
	}
`

export const PendingLogo = styled.div`
	margin-bottom: 1.25rem;

	img {
		height: 150px;
	}
`

export const PendingTitle = styled.h1`
	font-weight: bold;
	font-size: 2rem;
	color: #FFFFFF;
`


export const PendingSubmit = styled.button`
	background-color: ${(props) => props.theme.colors.secondary};
	border: none;
	padding: 10px 40px;
	text-decoration: none;
	border-radius: 10px;
	color: #fff;
	cursor: pointer;
	width: 20rem;
	margin-top: 10px;
	transition: all 0.2s;
	font-size: 1rem;
	font-weight: bold;
	height: auto;

	&:hover {
		background-color: ${(props) => lighten(0.05, props.theme.colors.secondary)};
	}
`

export const PendingSubmitBox = styled.div`
	margin-top: 0.1rem;
	text-align: center;
`

export const PendingField = styled.div`
	display: flex;

	flex-direction: column;

`

export const PlansContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(1, minMax(300px, auto));
    gap: 25px;
    margin: 2.56rem;
`

export const PlansItem = styled.div`
    background-color: #8c8c8c;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    justify-content: center;
    padding: 2rem 0;

    h1 {
        font-size: 1.5rem;
    }
`

export const PlansList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 5px;
    align-items: center;
`

export const PlansValue = styled.div`
    display: flex;
    gap: 7px;
    align-items: center;
    h2 {
        color: ${(props) => props.theme.colors.text5};
        font-size: 1rem;
    }

    h3 {
        color: #201f1f;
        font-size: 0.8rem;
    }
`

export const PlansListItem = styled.li<IPlans>`
    list-style: none;
    font-family: 'Poppins', Arial, Helvetica, sans-serif;
    color: ${(props) => (props.on ? '#201F1F' : lighten(0.2, '#201F1F'))};
    text-decoration: ${(props) => (props.on ? 'none' : 'line-through')};
		font-size: 0.8rem;
`

export const HeaderImage = styled.div`
    width: 150px;

    img {
        max-width: 100%;
    }
`