import styled from 'styled-components'
import { darken } from 'polished'

export const Container = styled.div`
    height: 100vh;
    max-width: 830px;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;

    .steps-content {
        margin-top: 16px;
        border: 1px dashed #e9e9e9;
        border-radius: 2px;
        background-color: #fafafa;
        min-height: 200px;
        height: 800px;
        width: 100%;
        text-align: center;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .steps-action {
        margin-top: 24px;
    }

    .ant-steps-item-icon {
        color: #ff8b38;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 3px;
        width: 305px;

        input {
            border: none;
            border-bottom: 1px solid #eee;
            padding: 7px 4px;
            outline: none;
        }
    }
`

export const RegisterLogo = styled.div`
    display: flex;
    justify-content: center;
    margin-bottom: 1.59rem;

    img {
        height: 50px;
    }
`

export const RegisterTitle = styled.h1`
    font-weight: bold;
`

export const RegisterMessage = styled.h4`
    font-weight: 400;
    font-size: 15px;
    color: #8c8c8c;
    margin-bottom: 1rem;
`

export const RegisterSubmit = styled.button`
    background-color: ${(props) => props.theme.colors.primary};
    border: none;
    padding: 10px 0;
    width: 100%;
    color: #fff;
    border-radius: 4px;
    transition: all 0.2s ease-in;
    outline: none;
    margin-top: 10px;

    &:focus {
        outline: none;
    }

    &:hover {
        background-color: ${(props) => darken(0.1, props.theme.colors.primary)};
    }
`

export const RegisterRegister = styled.div`
    margin-top: 20px;
    display: flex;
    justify-content: center;
    a {
        margin-top: 10px;
        font-size: 14px;
        color: #8c8c8c;
        transition: all 0.2s ease-in;

        &:hover {
            color: ${darken(0.2, '#8c8c8c')};
            text-decoration: none;
        }
    }
`

export const ErrorContainer = styled.div`
    margin-top: 3px;
    height: 35px;

    p {
        display: flex;
        color: red;
    }
`

export const RegisterField = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;

    label {
        display: flex;
    }
`
