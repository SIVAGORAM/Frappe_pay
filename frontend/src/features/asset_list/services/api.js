import { useFrappe } from '../../../hooks/useFrappe';

export const AssetListAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Asset List',
            fields: ['name', 'name1', 'code', 'description', 'category', 'active'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Asset List',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
             return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Asset List',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Asset List',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Asset List',
            name: name
        });
    }
};
