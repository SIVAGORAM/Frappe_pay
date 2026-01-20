# Copyright (c) 2026, Siva and contributors
# For license information, please see license.txt

import frappe
from frappe import _

def get_context(context):
	"""Redirect legacy path to React App"""
	frappe.local.response["type"] = "redirect"
	frappe.local.response["location"] = "/payroll-app/company"

@frappe.whitelist()
def delete_company(name):
	"""Delete a Company record"""
	if not name:
		frappe.throw(_("Name is required"))
	
	try:
		frappe.delete_doc("Company", name)
		return {"status": "success", "message": _("Company deleted successfully")}
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "Company Delete Error")
		return {"status": "error", "message": str(e)}

@frappe.whitelist()
def save_company(doc):
	"""Create or Update a Company record"""
	import json
	
	if isinstance(doc, str):
		doc = json.loads(doc)
		
	is_new = not doc.get("name")
	
	try:
		if is_new:
			# Create new doc
			d = frappe.get_doc(doc)
			d.doctype = "Company"
			d.insert()
			action = "created"
		else:
			# Update existing
			d = frappe.get_doc("Company", doc.get("name"))
			d.update(doc)
			d.save()
			action = "updated"
			
		return {"status": "success", "message": _(f"Company {action} successfully"), "data": d.as_dict()}
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "Company Save Error")
		frappe.throw(str(e))

@frappe.whitelist()
def get_company_records():
	"""Fetch Company records for React List"""
	return frappe.get_all(
		"Company",
		fields=["name", "company_name", "location", "address", "description"],
		order_by="modified desc"
	)
