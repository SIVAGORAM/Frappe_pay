
export const PayBandsAPI = {
    doctype: 'Pay Bands',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Pay Bands',
            fields: ['name', 'name1', 'description', 'currency', 'year']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Pay Bands',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Pay Bands',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Pay Bands',
            name: name
        });
    }
};
