
export const BenefitsAPI = {
    doctype: 'Benefits',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Benefits',
            fields: ['name', 'year', 'month']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Benefits',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Benefits',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Benefits',
            name: name
        });
    }
};
