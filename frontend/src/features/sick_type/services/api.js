import { useFrappe } from '../../../hooks/useFrappe';

export const SickTypeAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Sick Type',
            fields: ['name', 'name1', 'offence_description'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Sick Type',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Sick Type',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Sick Type',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Sick Type',
            name: name
        });
    }
};
