
export const EarningsAPI = {
    doctype: 'Earnings',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Earnings',
            fields: ['name', 'name1', 'description', 'taxable', 'active']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Earnings',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Earnings',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Earnings',
            name: name
        });
    }
};
