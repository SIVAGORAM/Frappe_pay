export const DesignationAPI = {
    doctype: 'Designations', // Note: Plural per JSON
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Designations',
            fields: ['name', 'name1', 'description', 'active_', 'job_description']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Designations',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Designations',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Designations',
            name: name
        });
    }
};
