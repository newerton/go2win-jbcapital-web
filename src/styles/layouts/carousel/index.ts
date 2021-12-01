import styled from 'styled-components'

export const Container = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 20px;
    align-items: center;
    margin-top: 3rem;
`

export const CarouselText = styled.div`
    max-width: 650px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`

export const CarouselImage = styled.div`
    width: 600px;

    img {
        max-width: 100%;
    }
`
