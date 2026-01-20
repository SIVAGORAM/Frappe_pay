export const EmployeeTypeAPI = {
    doctype: 'Emp Types', // Note: Space in DocType name per JSON
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Emp Types',
            fields: ['name', 'name1', 'description', 'contract_type', 'is_probation', 'active']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Emp Types',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Emp Types',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Emp Types',
            name: name
        });
    }
};
