export interface Tax {
  id: string
  entity: string
  gender: string
  requestDate: string
  country: string
  taxAmount: string | number
  taxType: string
  [key: string]: any
}

export interface Country {
  id: string
  name: string
  code?: string
}
