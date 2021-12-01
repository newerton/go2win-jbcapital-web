export interface DataPie {
    id: string | number
    value: number
    [key: string]: string | number
}

interface Axios {
    x: string
    y: number
}

export interface DataLine {
    id: string
    color: string
    data: Axios[]
}
