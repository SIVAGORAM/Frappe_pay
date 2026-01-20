
// Company API Service
export const CompanyAPI = {
    getList: async (call) => {
        return await call('payroll.www.company.index.get_company_records');
    },

    get: async (call, name) => {
        return await call('frappe.client.get', { doctype: 'Company', name });
    },

    save: async (call, doc) => {
        return await call('payroll.www.company.index.save_company', { doc });
    },

    delete: async (call, name) => {
        return await call('payroll.www.company.index.delete_company', { name });
    }
};
