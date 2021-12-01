import styled from 'styled-components'

export const Container = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 6rem;
    flex-direction: column;
`

export const HowIcons = styled.div`
    display: grid;
    grid-template-columns: repeat(3, auto);
    align-items: center;
    justify-content: center;
    gap: 45px;
    margin: 1rem 2rem;

    img {
        height: 40px;
    }
`

export const HowIconsCoins = styled.div`
    display: grid;
    grid-template-columns: repeat(3, auto);
    align-items: center;
    justify-content: center;
    gap: 45px;
    margin: 1rem 2rem;

    img {
        height: 60px;
    }
`

export const Title = styled.h1`
    font-size: 2.8rem;
    color: ${(props) => props.theme.colors.text};

    span {
        color: ${(props) => props.theme.colors.primary};
    }
`