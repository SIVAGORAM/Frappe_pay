import { useFrappe } from '../../../hooks/useFrappe';

export const ThirdPartyLoansAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Third Party Loans',
            fields: ['name', 'name1', 'code', 'contact_person', 'email_id', 'phone_no'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Third Party Loans',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Third Party Loans',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Third Party Loans',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Third Party Loans',
            name: name
        });
    }
};
