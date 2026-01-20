
export const PayeSlabsAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Paye Slabs',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Paye Slabs',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Paye Slabs',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Paye Slabs',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Paye Slabs',
        name
    })
};
