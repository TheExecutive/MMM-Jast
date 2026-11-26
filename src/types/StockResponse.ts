import type { Quote } from 'yahoo-finance2/modules/quote'

export const requiredQuoteFields = [
  'regularMarketChange',
  'regularMarketChangePercent',
  'regularMarketPrice',
  'currency',
  'regularMarketPreviousClose'
] as const satisfies readonly (keyof Quote)[]

// longName is fetched for display but not required: Yahoo omits it for some futures and crypto symbols.
type RequiredQuote = Required<Pick<Quote, (typeof requiredQuoteFields)[number]>> & Pick<Quote, 'longName'>

export interface RawStockResponse {
  price?: Quote | RequiredQuote
  meta: StockResponse['meta']
}

export interface StockResponse {
  price: RequiredQuote
  meta: {
    purchasePrice?: number
    symbol: string
    displayCurrency?: string
    name?: string
    quantity?: number
    hidden?: boolean
    decimals?: number
  }
}
