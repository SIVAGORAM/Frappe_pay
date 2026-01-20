
export const EmployerCostsAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Employer Costs',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Employer Costs',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Employer Costs',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Employer Costs',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Employer Costs',
        name
    })
};
