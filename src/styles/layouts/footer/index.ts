import styled from 'styled-components'
import { darken } from 'polished'

export const Container = styled.div`
    background-color: #263035;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 25px;
    padding: 20px 0;
    margin-top: 2rem;
`

export const FotLink = styled.a`
    color: ${(props) => props.theme.colors.text4};
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        color: ${(props) => darken(0.3, props.theme.colors.text4)};
    }
`