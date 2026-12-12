export interface Certification {
  title: string
  issuer: string
  date?: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  // Add verified certifications here.
  // Example structure:
  // {
  //   title: 'Certificate name',
  //   issuer: 'Issuing organisation',
  //   date: 'Month Year',
  //   credentialUrl: 'Credential verification URL'
  // }
]
