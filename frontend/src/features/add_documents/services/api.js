import { useFrappe } from '../../../hooks/useFrappe';

export const AddDocumentsAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Add Documents',
            fields: ['name', 'name1', 'type', 'description', 'file'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Add Documents',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Add Documents',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Add Documents',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Add Documents',
            name: name
        });
    }
};
