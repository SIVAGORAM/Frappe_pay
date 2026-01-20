
export const ActivityAPI = {
    getList: (call) => call('frappe.client.get_list', {
        doctype: 'Activity',
        fields: ['*']
    }),
    save: (call, data, isNew) => {
        if (isNew) {
            return call('frappe.client.insert', {
                doc: {
                    doctype: 'Activity',
                    ...data
                }
            });
        }
        return call('frappe.client.save', {
            doc: {
                doctype: 'Activity',
                ...data
            }
        });
    },
    delete: (call, name) => call('frappe.client.delete', {
        doctype: 'Activity',
        name
    }),
    get: (call, name) => call('frappe.client.get', {
        doctype: 'Activity',
        name
    })
};
