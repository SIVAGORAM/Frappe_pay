
export const PayrollUnitsAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Payroll Units',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Payroll Units',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Payroll Units',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Payroll Units',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Payroll Units',
        name
    })
};
