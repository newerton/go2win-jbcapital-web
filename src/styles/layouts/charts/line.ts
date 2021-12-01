import styled from 'styled-components'
import { ResponsiveLine } from '@nivo/line'

export const ContainerLine = styled(ResponsiveLine)`
    border: 1px solid red;
    path {
        stroke: rgba(255, 5, 5, 1);
    }
`
