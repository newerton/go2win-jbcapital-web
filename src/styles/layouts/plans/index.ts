import styled from 'styled-components'

import { lighten } from 'polished'

import { IPlans } from './../../types/plans'

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 4rem 0;
`

export const PlansContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minMax(300px, auto));
    gap: 25px;
    margin: 2.56rem;
`

export const PlansItem = styled.div`
    background-color: #f9f9f9;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
    justify-content: center;
    padding: 2rem 0;

    h1 {
        font-size: 2rem;
    }
`

export const PlansIcon = styled.div`
img {
        height: 10rem;
    }
`

export const PlansList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
`

export const PlansValue = styled.div`
    display: flex;
    gap: 7px;
    align-items: center;
    h2 {
        color: ${(props) => props.theme.colors.secondary};
        font-size: 1.6rem;
    }

    h3 {
        color: #201f1f;
        font-size: 1.4rem;
    }
`

export const PlansListItem = styled.li<IPlans>`
    list-style: none;
    font-family: 'Poppins', Arial, Helvetica, sans-serif;
    color: ${(props) => (props.on ? '#201F1F' : lighten(0.2, '#201F1F'))};
    text-decoration: ${(props) => (props.on ? 'none' : 'line-through')};
`

export const PlansListItemCheck = styled.li<IPlans>`
    list-style: none;
    font-family: 'Poppins', Arial, Helvetica, sans-serif;
    color: ${(props) => (props.on ? '#201F1F' : lighten(0.2, '#201F1F'))};
    text-decoration: ${(props) => (props.on ? 'none' : 'line-through')};
    font-weight: bold;
`