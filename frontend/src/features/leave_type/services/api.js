export const LeaveTypeAPI = {
    doctype: 'Leave Types', // Note: Plural per JSON
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Leave Types',
            fields: [
                'name', 'name1', 'description', 'leave_type', 'color_code', 'paid_leave', 'gender'
            ]
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Leave Types',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Leave Types',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Leave Types',
            name: name
        });
    }
};
