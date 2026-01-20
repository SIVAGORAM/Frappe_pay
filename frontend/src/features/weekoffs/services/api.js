
export const WeekoffsAPI = {
    doctype: 'WeekOffs', // Note: Case sensitive
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'WeekOffs',
            fields: ['name', 'weekoff', 'day']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'WeekOffs',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'WeekOffs',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'WeekOffs',
            name: name
        });
    }
};
