interface Business {
  name: string
  phone: string
  email: string
  address: string
  hours: string
  since: number
}

export const business: Business = {
  name: 'Infinite Renovations',
  phone: '(847) 807-8668',
  email: 'sales@infiniterenovations.com',
  address: '1901 N. Roselle Rd., Schaumburg, IL 60195',
  hours: 'Mon–Fri 9 AM–5 PM, closed weekends',
  since: 2018,
}

export const ryanEmail = 'ryan@infiniterenovations.com'
export const callUrl = 'tel:+1' + business.phone.replace(/\D/g, '')
