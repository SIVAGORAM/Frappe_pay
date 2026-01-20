frappe.ui.form.on('SetUp', {

    refresh: function (frm) {

        // 1. Locations Filter (Keep your existing logic)
        if (frm.fields_dict['locations']) {
            frm.set_query('locations', function () {
                return {
                    filters: { 'locations': ['is', 'not set'] }
                };
            });
        }

        // 2. Populate Group Autocomplete
        // We ask the DB: "Give me all distinct group names that are NOT empty"
        frappe.db.get_list('SetUp', {
            fields: ['group'],
            distinct: 1,
            filters: {
                'group': ['is', 'set']  // <--- improved filter
            },
            limit: 500
        }).then(result => {

            // Convert the result objects {group: "HR"} into a simple list ["HR"]
            let existing_groups = result
                .map(r => r.group)
                .filter(val => val); // Double check to remove any stray empty values

            // Update the dropdown
            if (existing_groups.length > 0) {
                frm.set_df_property('group', 'options', existing_groups);
            }
        });
    },

    locations: function (frm) {
        // 3. Auto-fill Logic (Keep your existing logic)
        if (!frm.doc.locations) return;

        frappe.db.get_value('SetUp', frm.doc.locations,
            ['name1', 'description', 'active_', 'process_type', 'group']
        ).then(r => {
            let data = r.message;
            if (data) {
                frm.set_value({
                    'name1': data.name1,
                    'description': data.description,
                    'active_': data.active_,
                    'process_type': data.process_type,
                    'group': data.group,
                    't1_code': '',
                    'cost_category': '',
                    'cost_center': ''
                });
                frappe.show_alert({ message: __('Auto-filled'), indicator: 'green' });
            }
        });
    }
});