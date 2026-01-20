# Copyright (c) 2026, Siva and contributors
# For license information, please see license.txt

import frappe
from frappe import _

def get_context(context):
	"""Context for the SetUp webview page"""
	context.no_cache = 1
	context.show_sidebar = False
	context.title = _("SetUp Management")
	
	# Get all SetUp records and filter unique ones by name1
	all_records = frappe.get_all(
		"SetUp",
		fields=["name", "name1", "description", "active_", "process_type", "t1_code", "cost_category", "cost_center", "group"],
		order_by="modified desc"
	)
	
	# Filter to show only unique records (by name1)
	seen_names = set()
	unique_records = []
	for record in all_records:
		name1 = record.get("name1") or ""
		if name1 and name1 not in seen_names:
			seen_names.add(name1)
			unique_records.append(record)
		elif not name1:
			# Include records without name1 (use name as fallback)
			unique_records.append(record)
	
	context.setup_records = unique_records
	
	# Fetch unique groups for Autocomplete
	context.existing_groups = frappe.get_list("SetUp", fields=["group"], distinct=1, filters={"group": ["is", "set"]}, order_by="group asc", pluck="group")
	
	return context

@frappe.whitelist()
def delete_setup(name):
	"""Delete a SetUp record"""
	if not name:
		frappe.throw(_("Name is required"))
	
	try:
		frappe.delete_doc("SetUp", name)
		return {"status": "success", "message": _("Setup deleted successfully")}
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "SetUp Delete Error")
		return {"status": "error", "message": str(e)}

@frappe.whitelist()
def save_setup(doc):
	"""Create or Update a SetUp record"""
	import json
	
	if isinstance(doc, str):
		doc = json.loads(doc)
		
	is_new = not doc.get("name")
	
	try:
		if is_new:
			# Create new doc
			doc["doctype"] = "SetUp"
			d = frappe.get_doc(doc)
			d.insert()
			action = "created"
		else:
			# Update existing
			d = frappe.get_doc("SetUp", doc.get("name"))
			d.update(doc)
			d.save()
			action = "updated"
			
		return {"status": "success", "message": _(f"Setup {action} successfully"), "data": d.as_dict()}
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "SetUp Save Error")
		frappe.throw(str(e))

@frappe.whitelist()
def get_setup_records():
	"""Fetch Setup records with uniqueness logic matching the Jinja template"""
	all_records = frappe.get_all(
		"SetUp",
		fields=["name", "name1", "description", "active_", "process_type", "t1_code", "cost_category", "cost_center", "group"],
		order_by="modified desc"
	)
	
	seen_names = set()
	unique_records = []
	for record in all_records:
		name1 = record.get("name1") or ""
		if name1 and name1 not in seen_names:
			seen_names.add(name1)
			unique_records.append(record)
		elif not name1:
			unique_records.append(record)
			
	return unique_records
