import styled from 'styled-components'
import { lighten } from 'polished'

export const Container = styled.nav`
    margin: 1.65rem 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
`

export const NavMenu = styled.div`
    display: flex;
    gap: 50px;
`

export const NavLink = styled.a`
    color: ${(props) => props.theme.colors.text2};
    cursor: pointer;
    transition: all 0.2s;
    font-size: 1.1rem;
    font-weight: bold;

    &:hover {
        color: ${(props) => lighten(0.3, props.theme.colors.text2)};
    }
`
