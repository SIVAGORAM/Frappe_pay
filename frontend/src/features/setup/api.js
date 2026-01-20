
// Setup API Service
// Wraps Frappe calls for the Setup module

export const SetupAPI = {
    getList: async (call) => {
        // Calls the specialized Python API that handles filtering/uniqueness
        const records = await call('payroll.www.setupui.index.get_setup_records');
        return records.map(r => ({
            ...r,
            label: r.name1 || r.name, // Ensure we have a label for Sidebar
        }));
    },

    get: async (call, name) => {
        return await call('frappe.client.get', { doctype: 'SetUp', name });
    },

    save: async (call, doc) => {
        return await call('payroll.www.setupui.index.save_setup', { doc });
    },

    delete: async (call, name) => {
        return await call('payroll.www.setupui.index.delete_setup', { name });
    }
};
