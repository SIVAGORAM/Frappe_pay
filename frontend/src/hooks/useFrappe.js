import { useState, useCallback } from 'react';

export const useFrappe = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const call = useCallback(async (method, args = {}) => {
        setLoading(true);
        setError(null);
        return new Promise((resolve, reject) => {
            if (!window.frappe) {
                console.error("Frappe not found. Are you running inside Frappe?");
                // Mock for local dev outside Frappe
                // resolve({ message: "Mock Data" }); 
                // return;
            }

            window.frappe.call({
                method,
                args,
                callback: (r) => {
                    setLoading(false);
                    if (r.exc) {
                        setError(r.exc);
                        reject(r.exc);
                    } else {
                        resolve(r.message);
                    }
                },
                error: (r) => {
                    setLoading(false);
                    setError(r);
                    reject(r);
                }
            });
        });
    }, []);

    // Helper for get_list / get_all
    const getList = useCallback((doctype, fields = [], filters = {}) => {
        return call('frappe.client.get_list', {
            doctype,
            fields,
            filters,
            limit_page_length: 1000
        });
    }, [call]);

    const getDoc = useCallback((doctype, name) => {
        return call('frappe.client.get', { doctype, name });
    }, [call]);

    return { call, getList, getDoc, loading, error };
};
