import { useFrappe } from '../../../hooks/useFrappe';

export const StatutoryInterestAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Statutory Interest',
            fields: ['name'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Statutory Interest',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Statutory Interest',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Statutory Interest',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Statutory Interest',
            name: name
        });
    }
};
