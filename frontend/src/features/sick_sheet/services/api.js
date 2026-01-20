// SickSheet API Service
// import { Fraser } from 'frappe-react-sdk'; // Removed to prevent crash

export const SickSheetAPI = {
    doctype: 'SickSheet',
    
    getList: async (call) => {
        const result = await call('frappe.client.get_list', {
            doctype: 'SickSheet',
            fields: ['name', 'employee_name', 'employee_id', 'sick_type', 'status', 'submitted_date', 'location', 'department'],
            limit_page_length: 100,
            order_by: 'creation desc'
        });
        return result || [];
    },

    get: async (call, name) => {
        return await call('frappe.client.get', {
            doctype: 'SickSheet',
            name: name
        });
    },

    save: async (call, doc) => {
        if (doc.name) {
            return await call('frappe.client.set_value', {
                doctype: 'SickSheet',
                name: doc.name,
                fieldname: doc
            });
        } else {
            return await call('frappe.client.insert', {
                doc: { doctype: 'SickSheet', ...doc }
            });
        }
    },

    delete: async (call, name) => {
        return await call('frappe.client.delete', {
            doctype: 'SickSheet',
            name: name
        });
    }
};
