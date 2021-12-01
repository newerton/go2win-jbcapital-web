import styled from 'styled-components'

import { Tabs } from 'antd'

import { darken } from 'polished'

export const Container = styled.div`

	form {

		input {
			border: none;

			border-bottom: 1px solid #eee;

			background-color: #000000;

			color: #FFFFFF;

			padding: 7px 4px;
		}
		
		label {
			color: white;
		}
	}

`

export const CustomTab = styled(Tabs)`
	.ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
		color: ${(props) => props.theme.colors.primary};
	}

	.ant-tabs-tab {
		:hover {
			> .ant-tabs-tab-btn {
				color: ${(props) => props.theme.colors.primary};
			}
		}
	}

	.ant-tabs-tab-btn {
		:hover {
			color: ${(props) => props.theme.colors.primary};
		}
	}

	.ant-tabs-ink-bar {
		background-color: ${(props) => props.theme.colors.primary};
	}
`

export const CancelButton = styled.button`
	border: none;
	background: red;
	color: #fff;
	padding: 8px 18px;
	border-radius: 3px;
	transition: all 0.2s ease-in-out;

	:focus {
		outline: 0;
	}

	:hover {
		background-color: ${darken(0.2, 'red')};
	}
`

export const Title = styled.h1`
	font-size: 1.35rem;
`
