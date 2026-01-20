
import { createResource } from 'frappe-ui'

export const call = (method, args = {}) => {
  return window.frappe.call({
    method,
    args,
  })
}

export const getCompanies = () => {
  return createResource({
    url: 'payroll.www.company.index.get_company_records',
    cache: ['company']
  })
}

export const getCompany = (name) => {
  return createResource({
    url: 'frappe.client.get',
    params: {
        doctype: 'Company',
        name: name
    }
  })
}

export const saveCompany = (doc) => {
    return window.frappe.call({
        method: 'frappe.client.save',
        args: {
            doc: doc
        }
    })
}

export const deleteCompany = (name) => {
    return window.frappe.call({
        method: 'frappe.client.delete',
        args: {
            doctype: 'Company',
            name: name
        }
    })
}
