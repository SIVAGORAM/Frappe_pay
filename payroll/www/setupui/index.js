
frappe.ready(function () {
    console.log("SetupUI: index.js Loaded Successfully");

	// Initialize
	let currentEditName = null;
    
    // URL Check (e.g. ?name=LOC-001)
	const urlParams = new URLSearchParams(window.location.search);
	const editName = urlParams.get('name');

	if (editName) {
        console.log("SetupUI: Loading for Edit", editName);
		loadRecordForEdit(editName);
	}

	// New Setup Button
	$('#btn-new-setup').on('click', function () {
		clearForm();
		$('#form-header-title').text(__('New Setup'));
		$('#name1').focus();
		// Clear URL param
		window.history.pushState({}, document.title, window.location.pathname);
	});

	// Sidebar Item Click - TEMPLATE MODE (User Specs: Fetch Name/Desc..., Clear T1/Cost)
	$(document).on('click', '.sidebar-item', function () {
		let name = $(this).data('name');
        console.log("SetupUI: Sidebar Template Click", name);
        
		if (name) {
			// Highlight
			$('.sidebar-item').removeClass('active');
			$(this).addClass('active');
			
			// Load for Template
			loadRecordForTemplate(name);
		}
	});

    function loadRecordForTemplate(name) {
		frappe.call({
			method: 'frappe.client.get',
			args: { doctype: 'SetUp', name: name },
			callback: function(r) {
				if (r.message) {
					let data = r.message;
                    console.log("SetupUI: Template Data Fetched", data);

					// 1. AUTOFILL SPECIFIC FIELDS
                    $('#name1').val(data.name1 || '');      // Autofetch Name
                    $('#description').val(data.description || ''); // Autofetch Desc
                    $('#active_').val(data.active_ || 'Yes'); // Autofetch Active
                    $('#process_type').val(data.process_type || 'Auto'); // Autofetch Process
                    $('#group').val(data.group || '');      // Autofetch Group

                    // 2. CLEAR MANUAL FIELDS ("Users manually entered")
                    $('#t1_code').val('');
                    $('#cost_category').val('');
                    $('#cost_center').val('');
					
                    // 3. SET CONTEXT (New Record)
					currentEditName = null; // Forces INSERT
                    $('#record-name').val('');
					$('#form-header-title').text(__('New Setup (from {0})', [data.name1]));
					
					// Hide Delete Button (Cannot delete new)
					$('#btn-delete').hide();
					
					// Set hidden parent
					$('#locations').val(data.name);

                    frappe.show_alert({message: __('Template Loaded. Please Value T1/Cost Fields.'), indicator: 'blue'});
				}
			},
            error: function(r) {
                console.error("SetupUI: Template Fetch Error", r);
                frappe.msgprint({title: __('Error'), message: __('Could not fetch template details.'), indicator: 'red'});
            }
		});
    }

    // Load for Edit (From URL or List Page)
	function loadRecordForEdit(name) {
		frappe.call({
			method: 'frappe.client.get',
			args: { doctype: 'SetUp', name: name },
			callback: function(r) {
				if (r.message) {
					let data = r.message;
                    console.log("SetupUI: Data Fetched", data);
					
					// Populate Form
					populateForm(data);
					
					currentEditName = data.name;
					$('#record-name').val(data.name);
					$('#form-header-title').text(__('Edit: {0}', [data.name1]));
					
					// Show Delete Button
					$('#btn-delete').prop('disabled', false).show();
					
					// Set hidden parent
					$('#locations').val(data.locations || '');
				}
			},
            error: function(r) {
                console.error("SetupUI: Fetch Error", r);
                frappe.msgprint({title: __('Error'), message: __('Could not fetch record.'), indicator: 'red'});
            }
		});
	}
	
	// POPULATE HELPER
	function populateForm(data) {
		$('#name1').val(data.name1 || '');
		$('#description').val(data.description || '');
		$('#active_').val(data.active_ || 'Yes');
		$('#process_type').val(data.process_type || 'Auto');
		$('#group').val(data.group || '');
		
		$('#t1_code').val(data.t1_code || '');
		$('#cost_category').val(data.cost_category || '');
		$('#cost_center').val(data.cost_center || '');
	}

    // SAVE BUTTON
    $('#btn-save').on('click', function () {
		saveRecord();
	});

	function saveRecord() {
		if (!$('#name1').val()) {
			frappe.msgprint({title: __('Validation Error'), message: __('Name is required'), indicator: 'red'});
			return;
		}

		let doc = {
			doctype: 'SetUp',
			name1: $('#name1').val(),
			description: $('#description').val(),
			active_: $('#active_').val(),
			process_type: $('#process_type').val(),
			t1_code: $('#t1_code').val(),
			cost_category: $('#cost_category').val(),
			cost_center: $('#cost_center').val(),
			group: $('#group').val(),
			locations: $('#locations').val()
		};

		if (currentEditName) {
			doc.name = currentEditName;
		}

		let $btn = $('#btn-save');
		let originalText = $btn.html();
		$btn.prop('disabled', true).html('<i class="fa fa-spinner fa-spin"></i> ' + __('Saving...'));

        // CORRECTED API PATH
		frappe.call({
			method: 'payroll.www.setupui.index.save_setup',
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
                console.error("SetupUI: Save Error", r);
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

            // CORRECTED API PATH
			frappe.call({
				method: 'payroll.www.setupui.index.delete_setup',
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
		$('#setup-form')[0].reset();
		$('#record-name').val('');
		$('#locations').val('');
		$('.sidebar-item').removeClass('active');
		$('#form-header-title').text(__('New Setup'));
		$('#btn-delete').hide();
		$('#group-suggestions').hide();
	}

	// SEARCH
	$('#search-input').on('keyup', function () {
		let searchText = $(this).val().toLowerCase();
		$('.sidebar-item').each(function () {
			let name = $(this).find('.item-name').text().toLowerCase();
			if (name.includes(searchText)) $(this).show();
			else $(this).hide();
		});
		let visibleItems = $('.sidebar-item:visible').length;
		if (visibleItems === 0 && searchText) {
			if ($('#no-results').length === 0) $('#setup-list').append('<div id="no-results" class="text-center text-muted p-3">' + __('No setups found') + '</div>');
		} else {
			$('#no-results').remove();
		}
	});

	// AUTOCOMPLETE GROUP
	const $groupInput = $('#group');
	const $suggestions = $('#group-suggestions');
	const closeSuggestions = () => $suggestions.hide();

	$groupInput.on('input focus', function () {
		const val = $(this).val().toLowerCase();
		const groups = window.existingGroups || [];
		
        if (!val) { closeSuggestions(); return; }

		const matches = groups.filter(g => g.toLowerCase().includes(val));
		if (matches.length > 0) {
			let html = '';
			matches.forEach(g => {
				const regex = new RegExp(`(${val})`, 'gi');
				const label = g.replace(regex, '<strong>$1</strong>');
				html += `<div class="suggestion-item" data-val="${g}">${label}</div>`;
			});
			$suggestions.html(html).show();
		} else {
			closeSuggestions();
		}
	});

	$suggestions.on('click', '.suggestion-item', function () {
		const val = $(this).data('val');
		$groupInput.val(val);
		closeSuggestions();
	});

	$(document).on('click', function (e) {
		if (!$(e.target).closest('.form-group').length) closeSuggestions();
	});
});
