export interface Patent {
  authors: string
  title: string
  reference: string
}

export const patents: Patent[] = [
  {
    authors: 'J. Figueras, L. Miclea, G. Mois',
    title:
      'Method for the dynamic voltage scaling in an arithmetic-logic unit based on on-line error detection',
    reference: 'OSIM: 130282 / 30.03.2018',
  },
]
