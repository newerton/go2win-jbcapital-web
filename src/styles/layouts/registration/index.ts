import { lighten } from 'polished'
import styled from 'styled-components'

export const Container = styled.div`
    .ant-form {
        color: #8687a7;
    }
    .ant-form-item {
        color: #8687a7;
    }
    .btn-primary {
        color: #fff;
        background-color: #3b5de7;
        border-color: #3b5de7;
        border-radius: .25rem;
        font-weight: 400;
    }
    .btn-danger {
        color: #fff;
        background-color: #ff715b;
        border-color: #ff715b;
        border-radius: .25rem;
        font-weight: 400;
    }
`

export const RegisterImage = styled.div`
    flex: 1 1 300px;
    display: flex;
    justify-content: center;

    img {
        height: 25rem;
    }
`

export const RegisterForm = styled.div`
    flex: 1 1 150px;
    display: flex;
    flex-direction: column;
    gap: 15px;

    input, #passInput {
        background-color: #f5f6f8;
        border: 1px solid #dedede;
        padding: 10px 12px;
        border-radius: 10px;
    }

    #message {
        background-color: #f5f6f8;
        border: 1px solid #dedede;
        padding: 10px 12px;
        border-radius: 10px;
        height: 180px;
    }

    label {
        font-weight: bold;
        color: ${(props) => props.theme.colors.text2};
    }

    #buttonMessage, #buttonRegister {
        background-color: ${(props) => props.theme.colors.secondary};
        border: none;
        padding: 10px 40px;
        text-decoration: none;
        border-radius: 10px;
        color: #fff;
        cursor: pointer;
        width: 100%;
        margin-top: 10px;
        transition: all 0.2s;
        font-size: 1rem;
        font-weight: bold;
        height: auto;

        &:hover {
            background-color: ${(props) => lighten(0.05, props.theme.colors.secondary)};
        }
    }

    .ant-picker, .ant-input-affix-wrapper {
        padding: 0;
    }
`
