
export const DeductionsAPI = {
    doctype: 'Deductions',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Deductions',
            fields: ['name', 'name1', 'description', 'is_fixed_deduction', 'active']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Deductions',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Deductions',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Deductions',
            name: name
        });
    }
};
