
frappe.ready(function () {
    console.log("CompanyUI: index.js Loaded");

	// Initialize
	let currentEditName = null;

	// New Company Button
	$('#btn-new-company').on('click', function () {
		clearForm();
		$('#name1').focus();
	});

	// Sidebar Item Click - EDIT MODE (Standard)
	$(document).on('click', '.sidebar-item', function () {
		let name = $(this).data('name');
        console.log("CompanyUI: Sidebar Click", name);
        
		if (name) {
			// Highlight
			$('.sidebar-item').removeClass('active');
			$(this).addClass('active');
			
			// Load for Editing
			loadRecordForEdit(name);
		}
	});
    
    // LOAD RECORD
	function loadRecordForEdit(name) {
		frappe.call({
			method: 'frappe.client.get',
			args: { doctype: 'Company', name: name },
			callback: function(r) {
				if (r.message) {
					let data = r.message;
                    console.log("CompanyUI: Data Fetched", data);
					
					// Populate Form
					populateForm(data);
					
					currentEditName = data.name;
					$('#record-name').val(data.name);
					
					// Show Delete Button
					$('#btn-delete').prop('disabled', false).show();
				}
			},
            error: function(r) {
                console.error("CompanyUI: Fetch Error", r);
                frappe.msgprint({title: __('Error'), message: __('Could not fetch record.'), indicator: 'red'});
            }
		});
	}
	
	// POPULATE HELPER
	function populateForm(data) {
		$('#company_name').val(data.company_name || '');
		$('#address').val(data.address || '');
		$('#location').val(data.location || '');
		$('#description').val(data.description || '');
	}

    // SAVE BUTTON
    $('#btn-save').on('click', function () {
		saveRecord();
	});

	function saveRecord() {
		if (!$('#company_name').val()) {
			frappe.msgprint({title: __('Validation Error'), message: __('Company Name is required'), indicator: 'red'});
			return;
		}

		let doc = {
			doctype: 'Company',
			company_name: $('#company_name').val(),
			address: $('#address').val(),
			location: $('#location').val(),
			description: $('#description').val()
		};

		if (currentEditName) {
			doc.name = currentEditName;
		}

		let $btn = $('#btn-save');
		let originalText = $btn.html();
		$btn.prop('disabled', true).html('<i class="fa fa-spinner fa-spin"></i> ' + __('Saving...'));

        // API Endpoint
		frappe.call({
			method: 'payroll.www.company.index.save_company',
			args: { doc: doc },
			callback: function (r) {
				$btn.prop('disabled', false).html(originalText);

				if (r.message && r.message.status === 'success') {
					frappe.show_alert({message: r.message.message, indicator: 'green'});
					setTimeout(() => { location.reload(); }, 1000);
				} else {
                    frappe.msgprint({title: __('Error'), message: r.message ? r.message.message : 'Unknown Error', indicator: 'red'});
                }
			},
			error: function (r) {
				$btn.prop('disabled', false).html(originalText);
                console.error("CompanyUI: Save Error", r);
                frappe.msgprint({title: __('Server Error'), message: __('Failed to save. check console.'), indicator: 'red'});
			}
		});
	}
	
	// DELETE BUTTON
    $('#btn-delete').on('click', function () {
		deleteRecord();
	});

	function deleteRecord() {
		if (!currentEditName) return;

		frappe.confirm(__('Are you sure you want to delete <b>{0}</b>?', [currentEditName]), function () {
			let $btn = $('#btn-delete');
			$btn.prop('disabled', true);

			frappe.call({
				method: 'payroll.www.company.index.delete_company',
				args: { name: currentEditName },
				callback: function (r) {
					if (r.message && r.message.status === 'success') {
						frappe.show_alert({message: r.message.message, indicator: 'green'});
						setTimeout(() => { location.reload(); }, 1000);
					}
					$btn.prop('disabled', false);
				},
				error: function() {
					$btn.prop('disabled', false);
                    frappe.msgprint({title: __('Error'), message: __('Failed to delete.'), indicator: 'red'});
				}
			});
		});
	}

	// CLEAR
	$('#btn-cancel').on('click', function () {
		clearForm();
	});

	function clearForm() {
		currentEditName = null;
		$('#company-form')[0].reset();
		$('#record-name').val('');
		$('.sidebar-item').removeClass('active');
		$('#btn-delete').hide();
	}
});
