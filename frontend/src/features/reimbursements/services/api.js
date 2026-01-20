
export const ReimbursementsAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Reimbursements',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Reimbursements',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Reimbursements',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Reimbursements',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Reimbursements',
        name
    })
};
