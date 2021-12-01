import styled from 'styled-components'
import { InterfaceH } from '../types/h1'

export const Title = styled.h1<InterfaceH>`
    font-size: ${(props) => props.size + 'rem' || '3rem'};
    color: ${(props) => props.theme.colors.text};

    span {
        color: ${(props) => props.theme.colors.primary};
    }
`
