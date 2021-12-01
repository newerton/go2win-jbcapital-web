import styled from 'styled-components'
import { InterfacePara } from './../types/p'

export const P = styled.p<InterfacePara>`
    color: ${(props) => props.theme.colors.text2};
    line-height: 30px;
    text-align: ${(props) => props.align || 'left'};
    font-size: ${(props) => props.size + 'rem'};

    span {
        color: ${(props) => props.theme.colors.primary};
    }
`
export const PBold = styled.p<InterfacePara>`
    color: ${(props) => props.theme.colors.text3};
    line-height: 30px;
    text-align: ${(props) => props.align || 'left'};
    font-size: ${(props) => props.size + 'rem'};
    font-weight: bold;
`
export const PDark = styled.p<InterfacePara>`
    color: ${(props) => props.theme.colors.text};
    line-height: 30px;
    text-align: ${(props) => props.align || 'left'};
    font-size: ${(props) => props.size + 'rem'};

    span {
        color: ${(props) => props.theme.colors.primary};
    }
`