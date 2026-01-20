
export const HolidaysAPI = {
    doctype: 'Holidays',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Holidays',
            fields: ['name', 'year']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Holidays',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Holidays',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Holidays',
            name: name
        });
    }
};
