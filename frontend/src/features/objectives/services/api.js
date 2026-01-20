
export const ObjectivesAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Objectives',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Objectives',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Objectives',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Objectives',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Objectives',
        name
    })
};
