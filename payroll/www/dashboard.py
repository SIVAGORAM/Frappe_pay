
import frappe

def get_context(context):
    context.no_cache = 1
    # You can add more context like boot info if needed
    context.boot = frappe.sessions.get()
