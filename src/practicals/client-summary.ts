interface Project {
  title: string
  fee: number
  paid: boolean
}

interface Contacts {
  email?: string
  phone?: string
}

interface Client {
  name: string
  contacts?: Contacts
  projects: Project[]
}

interface ClientSummary {
  name: string
  email: string
  phone: string
  total: number
  unpaid: number
}

export function summariseClient(client: Client): ClientSummary {
  const email = client.contacts?.email ?? 'none'
  const phone = client.contacts?.phone ?? 'none'

  let total = 0
  let unpaid = 0

  for (const project of client.projects) {
    total += project.fee

    if (project.paid === false) {
      unpaid += project.fee
    }
  }
  return {
    name: client.name,
    email: email,
    phone: phone,
    total: total,
    unpaid: unpaid,
  }
}
