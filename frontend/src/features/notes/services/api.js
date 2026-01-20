import { useFrappe } from '../../../hooks/useFrappe';

export const NotesAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Notes',
            fields: ['name', 'new_remark'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Notes',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Notes',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Notes',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Notes',
            name: name
        });
    }
};
