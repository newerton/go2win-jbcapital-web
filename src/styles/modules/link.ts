import styled from 'styled-components'

import { lighten } from 'polished'

export const LinkStyle = styled.div`
    display: flex;
    a, button {
        color: #fff;
        background-color: ${(props) => props.theme.colors.secondary};
        padding: 15px 40px;
        text-decoration: none;
        border-radius: 10px;
        transition: all 0.2s;
        font-size: 1.1rem;
        font-weight: bold;

        &:hover {
            background-color: ${(props) => lighten(0.05, props.theme.colors.secondary)};
        }
    }
`

export const LinkButton = styled.div`
    display: flex;
    a {
        color: #959595;
        background-color: none;
        padding: 17px 50px;
        text-decoration: none;
        border-radius: 3px;
        transition: all 0.2s;
        border: 1px solid #959595;
        border-radius: 7px;

        &:hover {
            background-color: ${(props) => props.theme.colors.primary};
            border: 1px solid ${(props) => props.theme.colors.primary};
            color: #fff;
        }
    }

    button {
        color: #959595;
        background-color: none;
        padding: 17px 50px;
        text-decoration: none;
        border-radius: 3px;
        transition: all 0.2s;
        border: 1px solid #959595;
        border-radius: 7px;
        outline: none;

        &:hover {
            background-color: ${(props) => props.theme.colors.primary};
            border: 1px solid ${(props) => props.theme.colors.primary};
            color: #fff;
        }
    }
`
