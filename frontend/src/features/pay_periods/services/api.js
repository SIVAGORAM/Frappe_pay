import { useFrappe } from '../../../hooks/useFrappe';

export const PayPeriodsAPI = {
    getList: async (call) => {
        return await call('frappe.client.get_list', {
            doctype: 'Pay Periods',
            fields: ['name', 'year', 'payroll_type'],
            limit_page_length: 0
        });
    },
    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'Pay Periods',
            name: name
        });
    },
    save: async (call, data, isNew = false) => {
        if (isNew) {
            return await call('frappe.client.insert', {
                doc: {
                    doctype: 'Pay Periods',
                    ...data
                }
            });
        } else {
            return await call('frappe.client.save', {
                doc: {
                    doctype: 'Pay Periods',
                    ...data
                }
            });
        }
    },
    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'Pay Periods',
            name: name
        });
    }
};
