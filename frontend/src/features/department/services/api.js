
export const DepartmentAPI = {
    doctype: 'Departments', // Note: Plural as per JSON
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Departments',
            fields: ['name', 'name1', 'description', 'parent_department', 'active']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Departments',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Departments',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Departments',
            name: name
        });
    }
};
