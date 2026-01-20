import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { ActivityAPI } from './services/api';

const ActivityList = () => {
    const columns = [
        { header: 'Activity Name', key: 'activity_name' },
        { header: 'Unit Rate', key: 'unit_rate' },
        { header: 'Payroll Unit', key: 'payroll_unit' },
        { header: 'Active', key: 'active', render: (r) => (
            <span className={`px-2 py-1 rounded text-xs ${r.active === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {r.active}
            </span>
        )}
    ];

    return (
        <GenericList 
            title="Activity" 
            api={ActivityAPI} 
            columns={columns} 
            basePath="/activity" 
            breadcrumbs={['Activity', 'List']}
        />
    );
};

export default ActivityList;
