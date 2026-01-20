
export const LoanTypesAPI = {
    doctype: 'Loan Types',
    
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Loan Types',
            fields: ['name', 'name1', 'description', 'maxamount', 'percentage']
        });
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Loan Types',
            name: name
        });
    },

    save: async (call, data) => {
        return await call('frappe.client.save', {
            doc: {
                doctype: 'Loan Types',
                ...data
            }
        });
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Loan Types',
            name: name
        });
    }
};
